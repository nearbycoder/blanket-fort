// 6 more choose-your-own-adventure stories for Blanket Fort's Story Nook (part 2).
export const MORE_PATHS_2 = [
  {
    id: 'umbrella-island',
    title: 'The Island of Lost Umbrellas',
    start: 'gust',
    pages: {
      gust: [
        'On a breezy Tuesday, a remarkably polite gust of wind slides right underneath your bright yellow umbrella, lifts your boots cleanly off the pavement, and carries you smoothly over the rooftops—straight onto a sunny green island shaped like a teacup saucer.',
        [['Fold your umbrella and look around', 'shore'], ['Glide a little further towards the colourful hill', 'hill']]
      ],
      shore: [
        'Along the golden pebble beach, dozens of umbrellas of every stripe and polka-dot are planted upright in the sand like cheerful giant mushrooms. Beneath a big tartan golf umbrella sits a friendly puffin wearing a brass whistle. "Welcome to Parasol Cay!" he chirps. "Here for the Breeze Parade or looking for a lost handle?"',
        [['Ask about the Breeze Parade', 'parade'], ['Walk up the colourful hill to explore', 'hill']]
      ],
      hill: [
        'At the crest of the hill stands a cosy wooden workshop where an old tortoise polishes bent umbrella spokes and stitches bright patches onto tired canopies. Beside his bench floats a tiny striped sunshade hovering two feet off the ground all by itself. "Careful with that one," chuckles the tortoise. "It\'s ticklish!"',
        [['Offer to help patch a polka-dot umbrella', 'patch'], ['Say hello to the hovering sunshade', 'hover']]
      ],
      parade: [
        'Every afternoon when the sea breeze turns warm, all the lost umbrellas on the island open together and dance down the sandy promenade! Only today, the puffin sighs, the wind-band has lost its bass drum—a giant upturned beach umbrella that rolled into the dunes.',
        [['Help search the grassy dunes', 'dunes'], ['Offer to clap the rhythm with wooden spoons', 'spoons']]
      ],
      patch: [
        'You pick a cheerful patch of starry blue cloth and stitch it neatly over a tiny tear. The moment you knot the thread, the polka-dot umbrella pops open with a grateful snap and spins like a pinwheel! The tortoise lets you choose a tiny brass button for your coat, and a friendly tailwind floats you straight back to your garden gate.',
        []
      ],
      hover: [
        'You whisper a gentle hello, and the striped sunshade dips playfully down like a puppy! It leads you to a secret picnic clearing where rain-clouds have left bowls of sweet dewberry lemonade. After a merry ride gliding three feet above the clover, your own yellow umbrella catches the homeward breeze and sets you softly on your doorstep.',
        []
      ],
      dunes: [
        'Behind a tuft of marram grass you find the big striped beach umbrella—sheltering a family of tiny sandpipers who were taking a nap in its shade! Rather than disturb them, you invite the sandpipers to ride inside it to the parade. Everyone cheers, and the Breeze Parade becomes the happiest procession Parasol Cay has ever seen.',
        []
      ],
      spoons: [
        'Clack-clack, tap-tap! Your wooden-spoon rhythm is so lively that every tartan, flowery, and polka-dot umbrella twirls in two neat rows down the beach! Even the waves seem to clap along. When the sun leans west, the puffin salutes you with his whistle, and the polite Tuesday wind carries you safely home in time for dry socks and soup.',
        []
      ]
    }
  },
  {
    id: 'starlight-express',
    title: 'The Lantern Boat on Mirror Lake',
    start: 'jetty',
    pages: {
      jetty: [
        'At twilight, Mirror Lake turns so still that the stars look like they are floating right inside the water. Tied to the wooden jetty is a curved cedar skiff hung with six warm paper lanterns. Inside sits a courteous river otter wearing a striped waistcoat and holding a map drawn in glowing firefly ink.',
        [['Step carefully into the lantern boat', 'boat'], ['Ask the otter what the glowing map shows', 'map']]
      ],
      map: [
        'The otter unrolls the bark map proudly. Three shimmering spots pulse softly across the lake: the Echoing Reed-Bed, the Island of Wishing Stones, and the Floating Tea-Barge. "The lake is calmest before moonrise," says the otter. "Shall I hand you the spare oar?"',
        [['Row together towards the Echoing Reed-Bed', 'reeds'], ['Row together towards the Wishing Stones', 'stones'], ['Row straight for the Floating Tea-Barge', 'barge']]
      ],
      boat: [
        'Dip, glide, shimmer! The boat leaves twin ribbons of silver starlight behind it. Halfway across the lake, a curious heron standing on a mossy post nods politely. "If you\'re heading for the Tea-Barge," it murmurs, "tell the water-voles the peppermint is ready. Or if you want a riddle, try the Wishing Stones!"',
        [['Head to the Island of Wishing Stones', 'stones'], ['Deliver the heron\'s message to the Tea-Barge', 'barge']]
      ],
      reeds: [
        'Among the tall whispering reeds, every gentle sound you make comes back transformed into music! When the otter taps his oar, the reeds reply with a soft xylophone chord. Deep in the green archway, a tiny lost duckling is peeping softly because it swam past its mother\'s nest in the twilight.',
        [['Light your brightest paper lantern to guide it home', 'duckHome'], ['Sing a soft rowing song so its mother hears', 'duckSong']]
      ],
      stones: [
        'The little island is paved with smooth flat pebbles that shine like silver coins. In the middle sits a wise painted turtle beside a carved stone bowl of lake water. "Drop in a kind wish for someone else," smiles the turtle, "and watch what ripples back."',
        [['Wish a wonderful tomorrow for a friend', 'friendWish'], ['Ask the turtle for his favourite lake riddle', 'riddle']]
      ],
      barge: [
        'The Floating Tea-Barge is strung with glowing jam-jar lights and moored between two weeping willows. Three cheerful water-voles run the brass samovar, pouring steaming mugs of honey-mint tea and handing out warm oat biscuits! "Message from the heron?" they cheer. "Hooray—tonight\'s concert can begin!"',
        [['Stay for the firefly fiddle concert', 'concert'], ['Help hang two extra jam-jar lanterns', 'lanterns']]
      ],
      duckHome: [
        'You hold the golden paper lantern low over the water, turning the dark reeds into a warm glowing corridor. Out paddles the mother duck with a joyful quack, tucking her little one safely under her wing! The otter bows to you with both paws, and all the way back to the jetty, fireflies escort your boat like a golden crown.',
        []
      ],
      duckSong: [
        'You hum a gentle lullaby, and the Echoing Reed-Bed doubles your melody in rich wooden harmony! Within moments, a whole raft of ducks glides out from the willow roots, following the music straight to their stray chick. You row back under the rising moon knowing the lake will remember your song all summer.',
        []
      ],
      friendWish: [
        'You drop a smooth white pebble into the bowl with a quiet wish. Instantly, rings of pale silver light spread across the whole lake, turning every reflected star briefly gold! On the jetty back home, you find a heart-shaped flat stone tucked inside your pocket—and the very next morning, your friend has the luckiest day of the year.',
        []
      ],
      riddle: [
        '"What travels across the whole lake without ever making a splash?" asks the turtle with a twinkle. You think for a moment and point up at the glowing crescent moon! The turtle claps gently with his front flippers and gifts you a tiny folded lotus leaf that smells of summer evenings whenever you open it.',
        []
      ],
      concert: [
        'A cricket plays fiddle, a frog plucks a reed-bass, and the otter taps a neat rhythm on the side of his boat while fireflies waltz over the water! You sip warm honey-mint tea and nibble oat biscuits until the stars tilt softly westward, then glide peacefully back to the jetty in time for bed.',
        []
      ],
      lanterns: [
        'You tie two bright jam-jar lights to the highest willow branch, and suddenly the reflection in Mirror Lake looks like a whole upside-down village of gold! The water-voles name you Honorary Keeper of the Lamp, and whenever you look out at evening puddles after rain, you half expect to see the little tea-barge floating by.',
        []
      ]
    }
  },
  {
    id: 'secret-greenhouse',
    title: 'The Glasshouse of Talking Plants',
    start: 'door',
    pages: {
      door: [
        'Tucked behind the ivy wall at the quiet end of the botanical park stands a small curved glasshouse with a brass doorknob shaped like a watering can. As you pass, you distinctly hear a polite sneeze coming from inside, followed by a voice saying, "Bless you, Fern!"',
        [['Turn the watering-can handle and step inside', 'inside'], ['Knock softly on the misty glass', 'knock']]
      ],
      knock: [
        'A cheerful sunflower peers round a tall potted palm and waves a broad green leaf. "Come in, come in—shut the door quickly so the warm stays in! We\'re rehearsing for the Autumn Flower Show!"',
        [['Step inside and meet the sunflower', 'inside']]
      ],
      inside: [
        'Warmth wraps around you like a damp wool blanket, smelling of mint, damp soil, and oranges. Every pot is humming with friendly chatter! On the sunlit bench sits a giant sunflower polishing its petals, while in a shady corner, a tiny round cactus in a striped pot looks terribly nervous.',
        [['Ask the sunflower about the Flower Show', 'sunflower'], ['Walk over to cheer up the little cactus', 'cactus'], ['Inspect the humming brass watering can', 'wateringCan']]
      ],
      sunflower: [
        '"I\'m entering Best Smile!" boasts the sunflower kindly, leaning down to tell you a secret. "Though between you and me, the ferns know the funniest riddles—and the little cactus over there has been growing a secret flower bud for three whole years, only he\'s shy about opening it!"',
        [['Go encourage the shy cactus', 'cactus'], ['Trade riddles with the giggling ferns', 'ferns']]
      ],
      cactus: [
        '"Hello," whispers the tiny cactus, tucking his prickles in as politely as he can. "Everyone else here is so leafy and soft. What if my blossom looks silly?" On his very top sits a tight, rosy little bud, trembling slightly.',
        [['Tell him that prickly friends are wonderful too', 'kindWords'], ['Bring him a tiny sunbeam mirror from the shelf', 'sunMirror']]
      ],
      wateringCan: [
        'The brass watering can is stamped RAINWATER OF KINDNESS, EST. 1899. When you tilt it slightly, instead of plain drops, it pours out tiny glittering musical rainbows! A row of sleepy lavender seedlings perks up at once and sighs happily.',
        [['Give every plant a gentle sprinkle', 'sprinkleAll'], ['Save the last sparkling drop for the shy cactus', 'cactusDrop']]
      ],
      ferns: [
        'The maidenhair ferns tell you three remarkably leafy jokes—including "Why did the tomato blush? Because it saw the salad dressing!"—and laugh so hard their fronds tickle your ears! In return, you teach them your favourite knock-knock joke, and they award you an Honorary Green Thumb badge woven from sweet clover.',
        []
      ],
      kindWords: [
        'You tell the little cactus that hedges, hedgehogs, and star-flowers all have points, and they are some of the loveliest things in the world. Slowly, slowly, his rosy bud unfurls—into a dazzling golden-pink blossom that smells of summer peaches! Every plant in the glasshouse rustles its leaves in a standing ovation.',
        []
      ],
      sunMirror: [
        'You prop a small brass pocket mirror beside his striped pot so a warm golden sunbeam bounces straight onto his cosy corner. The cactus gives a delighted little sigh—pop!—and opens a bright crimson star-blossom! At the Flower Show the next day, he wins First Prize for Most Surprising Beauty.',
        []
      ],
      sprinkleAll: [
        'Every orchid, lemon tree, and basil pot drinks in the musical raindrops and breaks into a gentle green chorus! The whole glasshouse glows amber and emerald in the afternoon sun. When you step back into the park, a single fragrant sprig of mint sits tucked behind your ear.',
        []
      ],
      cactusDrop: [
        'One shimmering rainbow drop lands gently on the cactus\'s rosy bud. At once it opens wide like a tiny velvet crown, and the whole glasshouse fills with the soft hum of happy bees! The cactus beams proudly, and gifts you a smooth terracotta pebble that always stays slightly warm in your pocket.',
        []
      ]
    }
  },
  {
    id: 'paper-kingdom',
    title: 'The Kingdom of Folded Paper',
    start: 'crane',
    pages: {
      crane: [
        'On your desk sits the paper crane you carefully folded before dinner. As you switch on the bedside lamp, it stretches both creased wings, gives a crisp papery flutter, and taps its beak against your notebook—where a neat folded archway has just popped up from the middle page!',
        [['Step through the folded paper archway', 'city'], ['Fold a small paper hat first, then step through', 'hatCity']]
      ],
      hatCity: [
        'Wearing your jaunty folded-newspaper cap, you step straight onto a sunlit boulevard paved in warm cream stationery! A cardboard guard in a shiny foil helmet salutes at once. "Aha! A Royal Folder! The Paper King has been hoping for a visitor!"',
        [['Walk across the Origami Bridge to the Palace', 'palace'], ['Stroll down to the Paper-Boat Harbour', 'harbour']]
      ],
      city: [
        'Everything here is folded with astonishing care: spiral-bound towers, concertina bridges, and fluttering tissue-paper clouds pinned gently to a pale blue sky! Your paper crane glides ahead and lands on a signpost pointing two ways: THE PALACE OF CRISP CORNERS and PAPER-BOAT HARBOUR.',
        [['Follow the crane to the Palace', 'palace'], ['Explore Paper-Boat Harbour', 'harbour']]
      ],
      palace: [
        'In the grand courtyard, the Paper King—made of embossed gold card with a bookmark cape—is staring worriedly at a fluttering breeze. "A stray draft from an open window blew half our Royal Orchestra\'s sheet music into the Confetti Trees!" he sighs. "And tonight is the Lantern Fold!"',
        [['Climb the sturdy cardboard stairs into the Confetti Trees', 'confetti'], ['Offer to fold brand-new paper flutes for the band', 'flutes']]
      ],
      harbour: [
        'Down at the harbour, fleets of crisp white paper boats bob upon a shimmering sea of crinkled blue tissue paper! A tiny origami frog wearing a sailor collar waves from the pier. "One of our best postage-stamp sails came unstuck! Can you help us launch the Evening Ferry?"',
        [['Fold a strong double-wing sail for the ferry', 'sail'], ['Steer the ferry out to the Bookmark Lighthouse', 'bookmarkLight']]
      ],
      confetti: [
        'Climbing the folded steps is easy as walking up a giant pop-up book! Nestled among colourful tissue blossoms you rescue every single sheet of music—plus a shy folded paper fox who had climbed up to watch the sunset. That evening, the music plays brightly beneath glowing folded lanterns, and the King names you Grand Crease-Keeper of the Realm.',
        []
      ],
      flutes: [
        'With neat folds and tiny snips, you craft six gleaming paper whistles and a rolled cardboard trumpet! The Royal Orchestra tries them out and produces a delightfully breezy, flutey tune that makes every tissue cloud bob in rhythm. When you step back onto your desk, your notebook has a tiny gold foil star stuck neatly in the corner.',
        []
      ],
      sail: [
        'Your double-wing sail catches the gentle desk-fan breeze cleanly, and the Evening Ferry skims smoothly across the crinkled blue sea while cardboard dolphins leap beside the bow! The sailor frog gives you a crisp three-cheer salute and presents you with an origami lily that opens whenever you breathe softly on it.',
        []
      ],
      bookmarkLight: [
        'Out at the Bookmark Lighthouse, an origami owl keeps a warm firefly tucked safely behind a tracing-paper window so no paper boat ever loses its way. You help polish the golden tassel on the roof, then sail gently home—and next time you open your favourite storybook, there is a brand-new paper crane waiting faithfully at your page.',
        []
      ]
    }
  },
  {
    id: 'attic-globe',
    title: 'The Spinning Globe in the Attic',
    start: 'attic',
    pages: {
      attic: [
        'Helping Grandad tidy the sunlit attic, you uncover an old brass-mounted globe painted in soft blues and warm yellows. Along the brass stand is engraved: SPIN ONCE WITH A CURIOUS HEART. When you give it a gentle turn, it hums like a spinning top and glows warm amber!',
        [['Stop the spinning globe with your fingertip', 'spin'], ['Trace the painted sea-monsters along the ocean first', 'seaMonster']]
      ],
      seaMonster: [
        'As your finger traces a smiling painted sea-serpent near the southern islands, the little serpent winks! A brass keyhole clicks open on the attic dormer wall, revealing three softly glowing doorways—one smelling of pine snow, one of warm sea salt, and one of roasted cinnamon.',
        [['Step through the pine-snow doorway', 'yurt'], ['Step through the sea-salt doorway', 'reef'], ['Step through the cinnamon doorway', 'bazaar']]
      ],
      spin: [
        'Your fingertip lands neatly—and the attic dormer swings open onto a sunlit stone landing with three painted brass signposts: THE SNOWY YURT, THE CORAL LAGOON, and THE LANTERN BAZAAR. A tiny brass compass on the sill spins merrily, waiting for you.',
        [['Visit the Snowy Yurt', 'yurt'], ['Visit the Coral Lagoon', 'reef'], ['Visit the Lantern Bazaar', 'bazaar']]
      ],
      yurt: [
        'You step out onto sparkling crisp snow under a sky of dancing green ribbons! Inside a round felt yurt, a cheerful grandmother is pouring spiced warm milk while a baby reindeer naps by the stove. "Just in time!" she laughs. "We\'re hanging bells on the winter sled!"',
        [['Help tie the silver sleigh bells', 'bells'], ['Sit by the stove and hear a Northern Lights story', 'aurora']]
      ],
      reef: [
        'Warm turquoise waves lap a quiet sandy bay where a wooden glass-bottom boat waits tied to a palm tree! Peering down through the clear floor, you see bright clownfish weaving through lavender coral and a giant smiling sea turtle carrying a shiny brass key on its shell.',
        [['Follow the sea turtle in the glass-bottom boat', 'turtleKey'], ['Collect rainbow shells along the sunlit cove', 'shells']]
      ],
      bazaar: [
        'Golden brass lanterns sway above warm sandstone stalls piled with woven rugs, honey figs, and painted wooden birds! A friendly weaver invites you to look at his loom, where a small blue carpet is missing its final woven border.',
        [['Weave a row of bright gold stars along the edge', 'carpet'], ['Sample warm honey pastries with the lantern-maker', 'pastries']]
      ],
      bells: [
        'Ting-a-ling-a-ling! You knot twelve silver bells onto the bright red harness, and the baby reindeer wakes up to give a tiny delighted hop! In gratitude, the grandmother wraps a miniature felt star around your wrist. When you step back into the attic, your cheeks are rosy and the brass globe is humming softly.',
        []
      ],
      aurora: [
        'She tells you how the green lights in the sky are the brushstrokes of foxes dancing across the snowy ridge, painting pictures for everyone who looks up. You sip warm spiced milk until your toes tingle, then step back through the doorway carrying a quiet wonder that makes even rainy evenings sparkle.',
        []
      ],
      turtleKey: [
        'You paddle gently over the turquoise reef until the friendly turtle drops the brass key onto a flat sunny rock—it opens a tiny carved driftwood box full of smooth sea-marbles! You leave a polite bow for the reef and return to the attic with a faint shimmer of ocean sunshine on your sleeves.',
        []
      ],
      shells: [
        'Along the cove you find spiralled pink shells that whisper soft ocean tides when held to your ear. A curious crab trades you a perfectly round white pebble for a cheerful wave. Back in the attic, Grandad smiles when he sees the shell in your hand. "Ah," he says warmly. "You found the globe\'s favourite bay."',
        []
      ],
      carpet: [
        'Under the weaver\'s patient hands, you shuttle bright golden thread back and forth until seven tiny stars shine along the indigo border. The weaver beams and insists you take a little woven bookmark square home. Every time you use it, you can almost smell warm cinnamon and hear market laughter.',
        []
      ],
      pastries: [
        'The lantern-maker shares warm flaky honey-puffs and shows you how coloured glass turns ordinary candlelight into rubies and emeralds. He folds a tiny pierced brass star for you to hang by your bedroom window—and back in the attic, Grandad declares it\'s the exact right hour for tea and stories.',
        []
      ]
    }
  },
  {
    id: 'blanket-castle',
    title: 'The Great Blanket Fort Expedition',
    start: 'tunnel',
    pages: {
      tunnel: [
        'You drape the big patchwork quilt over two dining chairs, tuck the sofa cushions tight around the sides, and crawl inside with your torch. Only tonight, when you reach the back of the blanket fort, the tartan sheet doesn\'t end at the wall—it opens into a long, cosy vaulted hallway made entirely of soft duvets and twinkling fairy lights!',
        [['Crawl forward into the Cushion Caverns', 'caverns'], ['Check the neat cardboard sign pinned to the arch', 'sign']]
      ],
      sign: [
        'Written in neat wax crayon, the sign reads: WELCOME TO THE GRAND FORT OF ALL BEDTIMES. SLIPPERS OPTIONAL. WATCH FOR TICKLISH PILLOWS. Below it hang two woven badges: EXPLORER and STORY-KEEPER.',
        [['Pin on the Explorer badge and head for the Cushion Caverns', 'caverns'], ['Pin on the Story-Keeper badge and visit the Pillow-Case Bridge', 'bridge']]
      ],
      caverns: [
        'The Cushion Caverns are towering, bouncy hills of velvet bolsters and corduroy pillows, glowing softly with golden string lights! Halfway up sits a very small bear wearing a knitted jumper and holding a mug of empty cocoa. "Hello!" he calls. "Do you know the way to the Hall of Warm Cocoa, or the Shadow-Puppet Theatre?"',
        [['Guide him towards the Hall of Warm Cocoa', 'cocoaHall'], ['Invite him to the Shadow-Puppet Theatre', 'shadowTheatre']]
      ],
      bridge: [
        'You cross a swaying suspension bridge woven from striped pillowcases over a fluffy ocean of rolled-up blankets! On the far tower stands Bookmark the Bunny—fluffy beige with one floppy ear—holding an enormous open storybook. "Just in time!" says Bookmark. "Page forty is missing its favourite cozy ending!"',
        [['Help Bookmark invent a wonderful new ending', 'bookmarkEnd'], ['Ask Bookmark to show you the Hall of Warm Cocoa', 'cocoaHall']]
      ],
      cocoaHall: [
        'Beneath a high canopy of starry blue fleece sits a long wooden table with a steaming silver pot of hot chocolate, bowls of tiny pink marshmallows, and a mountain of toasted crumpets! A sleepy tabby cat is stirring the pot with a cinnamon stick. "Extra marshmallows, or a swirl of whipped cream?"',
        [['Pile on three pink marshmallows and raise a toast', 'marshmallows'], ['Add whipped cream and share with the little bear', 'creamShare']]
      ],
      shadowTheatre: [
        'A bright bedside torch shines onto a crisp white sheet stretched between two broomsticks. Dozens of plush animals sit neatly in the front row, waiting expectantly! "Our puppeteer got the giggles!" whispers a patchwork elephant. "Would you put on a two-minute shadow show?"',
        [['Make a flying shadow-bird and a friendly rabbit', 'rabbitShow'], ['Make a dancing shadow-dragon who loves biscuits', 'dragonShow']]
      ],
      bookmarkEnd: [
        'Together you write a tale about a sleepy hedgehog who builds the cosiest fort in the meadow and invites the rainclouds in for tea. Bookmark sighs contentedly, curls up right on page forty, and gifts you a golden ribbon bookmark. When you crawl back out into your living room, the whole evening feels twice as snug.',
        []
      ],
      marshmallows: [
        'You clink mugs with the little bear, Bookmark the Bunny, and the tabby cat—toasting "To warm blankets and good stories!" The hot chocolate tastes like pure winter comfort. By the time you crawl back under the tartan quilt, you are pleasantly sleepy and completely certain that every blanket fort holds a secret room.',
        []
      ],
      creamShare: [
        'The little bear gets a magnificent white cream moustache on his very first sip, making the whole Hall of Warm Cocoa dissolve into soft, cosy laughter! Everyone hands you a warm crumpet for the journey back, and you emerge into your own cosy fort grinning from ear to ear.',
        []
      ],
      rabbitShow: [
        'With just your two hands in the torchlight, a floppy-eared shadow rabbit hops across the white sheet and waves hello to a soaring shadow-bird! Every teddy bear and wooden duck in the audience claps wildly. They award you a shiny tin-foil crown, which you wear proudly back through the cushion tunnel.',
        []
      ],
      dragonShow: [
        'Your shadow-dragon opens its great wobbly jaws—not to roar, but to politely ask for a digestive biscuit! The patchwork elephant laughs so hard he tumbles onto a bolster. After three encores, everyone settles down under the fairy lights for the quietest, happiest bedtime in Blanket Fort history.',
        []
      ]
    }
  }
];
