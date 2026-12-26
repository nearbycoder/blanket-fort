// 6 more choose-your-own-adventure stories for Blanket Fort's Story Nook (part 3).
export const MORE_PATHS_3 = [
  {
    id: 'snowglobe-village',
    title: 'The Snowglobe Village',
    start: 'shelf',
    pages: {
      shelf: [
        'On the top shelf of the antique shop sits a glass snowglobe no bigger than a grapefruit, holding a tiny crooked village lit by warm amber windows. As you gently shake it, the silver flakes swirl—and suddenly your boots crunch down onto real, sparkling snow right in the middle of the village square!',
        [['Walk toward the glowing bakery with the red door', 'bakery'], ['Follow the lantern-lit path up to the clocktower', 'tower']]
      ],
      bakery: [
        'Inside the snug bakery, a rosy-cheeked badger in a tall white hat is pulling tray after tray of star-shaped gingerbread from a brick oven. "Oh, good!" she beams. "The Midnight Snow-Bell needs a new sugar-clapper before twelve, or our winter snowflakes will stop swirling! Can you help?"',
        [['Help bake and decorate the golden sugar-clapper', 'clapper'], ['Offer to carry a warm basket of gingerbread up to the clocktower', 'towerGift']]
      ],
      tower: [
        'Up the winding wooden steps of the clocktower sits a snowy owl wearing brass spectacles, tapping worriedly at the big silver chime. "The clapper melted during an unusually enthusiastic cocoa spill," she explains politely. "Without a gentle ring at midnight, the whole snowglobe will forget how to drift!"',
        [['Suggest tying your shiny coat button as a tiny bell-clapper', 'buttonBell'], ['Climb up to the belfry window to look for a crystal icicle', 'icicle']]
      ],
      towerGift: [
        'You hurry up the lantern-lit stairs carrying the steaming basket of star-gingerbread. At the top, the snowy owl gasps with delight—not only does the warm scent cheer her right up, but nestled in the basket is a hard spun-sugar bell-clapper the badger tucked in as a surprise!',
        [['Ring the Midnight Snow-Bell together with the owl', 'ringTogether'], ['Share gingerbread with the whole village from the balcony first', 'feast']]
      ],
      clapper: [
        'Together you shape glowing golden barley-sugar into a neat bell-clapper and dust it with peppermint frost. When you carry it out to the square, the whole village cheers as the owl hoists it up by ribbon. Ding-a-ling! Soft silver flakes float lazily around you, lifting you gently right back onto the antique shop rug—with one real star-shaped biscuit warm in your pocket.',
        []
      ],
      buttonBell: [
        'You snip a spare brass button from inside your sleeve and tie it neatly with red yarn. At midnight, it strikes the silver chime with the clearest, sweetest "ting!" the village has ever heard! Fresh snow sparkles like diamond dust, and as the swirl clears, you are safely home—with the snowglobe on your windowsill glowing warmly in the dark.',
        []
      ],
      icicle: [
        'From the frosty belfry sill you pluck a chiming icicle shaped like a tiny silver spoon. When it taps the bell, a pure musical note ripples right through the glass dome! All the villagers wave their woolly scarves as a gentle whirlwind of snowflakes carries you smoothly back to the warm shop floor, rosy-cheeked and grinning.',
        []
      ],
      ringTogether: [
        'You and the snowy owl pull the braided velvet rope together—BONG! CHIME!—sending a golden shimmer rippling across every snowy rooftop. A tiny wooden sled glides down from the roof eaves, sweeps you cleanly through a rainbow of swirling glitter, and sets you softly down beside your own bed just as the clock strikes bedtime.',
        []
      ],
      feast: [
        'You pass warm gingerbread stars over the balcony rail to carolling mice, skating squirrels, and the smiling badger below! Every laugh makes the snowglobe twinkle brighter until the bell rings all by itself from sheer cheerfulness. You return home smelling faintly of cinnamon and pine, with a tiny glass snowflake charm pinned to your lapel.',
        []
      ]
    }
  },
  {
    id: 'subterranean-tea',
    title: 'The Underground Teashop',
    start: 'root',
    pages: {
      root: [
        'While sheltering from an April shower beneath the giant oak tree in the park, you notice a neat round brass doorknob set cleanly between two mossy roots. Painted above it in tiny gold letters is a sign: THE ROOT & KETTLE — OPEN FOR DRY SOCKS.',
        [['Knock twice and step politely inside', 'parlour'], ['Peek through the little round acorn-window first', 'window']]
      ],
      window: [
        'Through the curved glass you see a dazzling cosy room lit by glowing mushroom-lamps! Copper teapots hang from curved tree roots, and a polite mole wearing a green waistcoat is arranging tiny cucumber sandwiches on oak-leaf plates. He spots you and waves a cheerful brass spoon!',
        [['Open the door and come in for tea', 'parlour'], ['Wave back and ask about the singing copper kettle', 'kitchen']]
      ],
      parlour: [
        'Warmth wraps around you like a knitted blanket. "Welcome out of the rain!" greets Mr Velvet the mole. "We are hosting our annual Spring Root-Concert in five minutes, only our peppermint tea needs one pinch of sunlit clover—and our cellar honey-jar lid is stuck tight!"',
        [['Offer to help loosen the sticky honey-jar lid in the pantry', 'kitchen'], ['Volunteer to pick a sprig of clover from the root-skylight garden', 'skylight']]
      ],
      kitchen: [
        'Inside the warm tiled pantry, a gleaming copper kettle hums a gentle baritone tune while a giant golden jar of dandelion honey sits stubbornly on the bench. Beside it rests a clean striped tea-towel and a small wooden mallet.',
        [['Wrap the striped tea-towel round the lid and twist gently', 'honeyOpen'], ['Ask the singing kettle to puff a little warm steam on the lid', 'steamOpen']]
      ],
      skylight: [
        'Up a short ladder carved into the oak trunk lies a bright moss-lined glass dome looking right up through a shaft of clearing sunshine! Sweet purple clover grows in neat clay pots alongside a tiny sleeping hedgehog wrapped in a dry oak leaf.',
        [['Snip three bright clover leaves quietly without waking the hedgehog', 'cloverTea'], ['Leave a tiny biscuit crumb beside the hedgehog before climbing down', 'hedgehogFriend']]
      ],
      honeyOpen: [
        'With a steady twist of the cloth—POP!—the golden lid lifts cleanly off, filling the whole teashop with the bright scent of summer meadows! Mr Velvet names you Chief Honey-Taster, pours you a steaming cup of honey-peppermint tea, and when you climb back above the roots, the April shower has turned into a bright double rainbow.',
        []
      ],
      steamOpen: [
        'The proud copper kettle leans over with a musical whistle and puffs a polite cloud of warm steam onto the rim. Click! Off twists the lid as easily as butter! To thank you, the kettle teaches you its secret humming tune, and whenever you hear rain tapping on leaves afterwards, you know just how to hum along.',
        []
      ],
      cloverTea: [
        'You drop the three fresh clover leaves into the great china pot, and instantly the peppermint tea shimmers soft emerald-gold! As crickets and fieldmice play fiddles around the mossy hearth, you sip the cosiest cup of tea in the county—then step back into the sunlit park with completely dry socks.',
        []
      ],
      hedgehogFriend: [
        'Before you reach the bottom rung, the tiny hedgehog wakes up, sniffs the crumb delightedly, and trots down after you carrying a shiny amber acorn! He insists on sitting beside you during the whole Spring Root-Concert, and as you wave goodbye at the oak door, he hands you the golden acorn for luck.',
        []
      ]
    }
  },
  {
    id: 'kite-express',
    title: 'The Midnight Kite Express',
    start: 'window',
    pages: {
      window: [
        'Just as the bedroom clock chimes ten, a gentle tap-tap sounds on your windowpane. Hovering outside in the silver moonlight is an enormous patchwork diamond kite strung with tiny glowing paper stars—and hanging beneath its tail is a snug wicker basket big enough for one passenger!',
        [['Climb carefully into the wicker basket', 'launch'], ['Read the little brass luggage tag tied to the string', 'tag']]
      ],
      tag: [
        'In tidy curly handwriting, the luggage tag reads: MIDNIGHT KITE EXPRESS — NEXT STOPS: CLOUD HARBOUR & THE STAR-MENDER\'S PIER. TICKET PRICE: ONE GOOD WISH. The patchwork kite dips politely towards your sill, waiting for your answer.',
        [['Tuck a kind wish in your pocket and hop aboard', 'launch'], ['Ask the glowing paper stars where the string is tied', 'string']]
      ],
      launch: [
        'Whoosh—up you float, smooth as a soap bubble, rising cleanly above the sleepy chimney pots and silver-lit treetops! High above the bay, the night wind splits into two sparkling ribbons: one curving eastward towards Cloud Harbour, and one rising smoothly towards the Star-Mender\'s Pier.',
        [['Steer the silk ribbon eastward to Cloud Harbour', 'harbour'], ['Follow the silvery updraft to the Star-Mender\'s Pier', 'pier']]
      ],
      string: [
        'You lean out and trace the glowing cotton cord far up into the night sky—right to the friendly crescent moon, who is holding the wooden spool gently on its silver tip! The moon gives a warm, reassuring wink and tugs the line ever so lightly to invite you aboard.',
        [['Hop into the wicker basket and glide to the Star-Mender\'s Pier', 'pier'], ['Wave to the moon and sail over to Cloud Harbour', 'harbour']]
      ],
      harbour: [
        'Cloud Harbour is a floating boardwalk built from fluffy white cumulus planks, where dozens of paper lanterns and runaway fairground balloons bob happily at anchor. A cheerful sky-pelican in a striped jumper is trying to untangle a knot of rainbow kite-tails.',
        [['Help the pelican untangle the rainbow ribbons', 'untangle'], ['Trade your good wish for a jar of Cloud-Harbour breeze', 'breezeJar']]
      ],
      pier: [
        'At the Star-Mender\'s Pier, an elderly clockmaker with silver hair sits beside a velvet cushion, carefully polishing a tiny crooked shooting star that lost one point on a mountain peak. "Ah, a steady pair of hands!" she smiles warmly. "Would you hold the golden glue-pot or choose a shiny new star-tip?"',
        [['Hold the warm golden glue-pot steady while she mends it', 'mendStar'], ['Pick the brightest silver star-tip from her velvet tray', 'pickTip']]
      ],
      untangle: [
        'Patiently you loop blue over gold and crimson under green until every rainbow tail streams free! All twenty moored kites dip and bow in a dazzling sky-dance. The pelican presents you with a miniature silver compass, and the Midnight Kite Express glides smoothly straight back to your open windowsill.',
        []
      ],
      breezeJar: [
        'You whisper a warm wish for your whole neighbourhood, and the pelican seals a swirl of crisp starlit breeze inside a tiny corked glass bottle. All the way home the basket rocks gently as a cradle—and whenever a summer afternoon feels too stuffy, one tiny sniff of the bottle cools the whole room.',
        []
      ],
      mendStar: [
        'With your steady help, the little shooting star clicks cleanly back together and chimes like a wind-bell! It loops once playfully around your wicker basket, showering your pyjama sleeves in harmless golden sparkles before zooming joyfully back into the Milky Way. You land softly on your bedroom rug just in time for pleasant dreams.',
        []
      ],
      pickTip: [
        'You choose a gleaming five-sided tip cut from pure moonlight. The moment it snaps into place, the repaired star blazes cheerfully across the sky—and the clockmaker gifts you a paper star of your own to hang above your bed, where it glows softly whenever you switch off the lamp.',
        []
      ]
    }
  },
  {
    id: 'painted-door',
    title: 'The Chalk Door in the Alley',
    start: 'alley',
    pages: {
      alley: [
        'On the sunny brick wall behind the library, someone has drawn a neat arched doorway in bright yellow and sky-blue chalk—complete with a tiny chalk doorknob and a flowerpot beside the step. As you lean closer to admire the drawing, the chalk doorknob turns with a crisp little click!',
        [['Step carefully through the chalk doorway', 'courtyard'], ['Draw a friendly chalk cat beside the door before going in', 'chalkCat']]
      ],
      chalkCat: [
        'Using a stub of white chalk lying on the pavement, you sketch a plump smiling cat with curly whiskers. Immediately the chalk cat stretches, hops cleanly off the brickwork with a powdery puff, and trots proudly beside your shoes! "Lead the way!" it seems to purr.',
        [['Step through the chalk doorway with your new friend', 'courtyardCat']]
      ],
      courtyard: [
        'Beyond the brick wall lies a dazzling pastel plaza where every building, fountain, and cobbled lane is drawn in bright coloured chalk! At the centre stands a cheerful street-artist badger wearing a beret, frowning slightly at a grey raincloud drifting right towards the square.',
        [['Offer to draw a huge bright chalk umbrella over the plaza', 'umbrella'], ['Ask the badger how the Chalk Town keeps its colours bright', 'studio']]
      ],
      courtyardCat: [
        'In the bright pastel plaza beyond the door, your white chalk cat immediately bounds over to greet a chalk pigeon perched on a lemon-yellow fountain! The badger artist claps his paws in delight. "Splendid brushwork! Just in time, too—a cheeky grey raincloud is floating this way!"',
        [['Draw a giant cheerful rainbow awning across the sky together', 'awning'], ['Follow your chalk cat into the Colour-Box Studio', 'studio']]
      ],
      studio: [
        'Inside the cosy Colour-Box Studio, shelves overflow with glowing sticks of Sunshine Ochre, Meadow Mint, and Midnight Indigo. On the easel sits a half-finished painting of a wooden bridge leading to a cosy treehouse—only the planks in the middle are missing!',
        [['Sketch sturdy golden planks to finish the bridge', 'bridge'], ['Draw a soft spiral slide straight down into a pile of painted leaves', 'slide']]
      ],
      umbrella: [
        'Grabbing a jumbo stick of crimson chalk, you sweep a vast striped umbrella right across the pastel sky! When the cheeky grey cloud drizzles, the raindrops bounce merrily off the stripes like shiny silver beads and water the chalk daisies instead. The badger bows low and hands you a pocket box of never-shrinking chalk for home.',
        []
      ],
      awning: [
        'Side by side with the badger and your hopping chalk cat, you arc seven vivid rainbow stripes overhead. The approaching raincloud is so impressed it turns completely white and fluffy instead! You stroll back through the yellow doorway onto the sunny library alley, finding a tiny white chalk paw-print neatly stamped on your trainer.',
        []
      ],
      bridge: [
        'Stroke by stroke, your golden chalk planks snap solid beneath your feet! Crossing over to the cosy treehouse, you discover a warm picnic of chalk-drawn lemonade that tastes just like real lemons! After waving goodbye to the studio, you step home through the brick wall with bright ideas swirling in your head.',
        []
      ],
      slide: [
        'Wheee! Down the swirling violet chalk slide you zoom, landing cleanly in a rustling mountain of autumn-orange leaves with your chalk cat tumbling happily beside you! Everybody in the plaza bursts into applause—and when you walk back out into the quiet alley, you still hear a cheerful faint laugh echoing from the sunny brickwork.',
        []
      ]
    }
  },
  {
    id: 'cloud-orchard',
    title: 'The Orchard Above the Fog',
    start: 'ladder',
    pages: {
      ladder: [
        'Early on a misty autumn morning, you walk into the back meadow and find a tall wooden orchard ladder leaning straight up into the soft white fog—with no tree in sight! Hanging from the third rung is a woven willow basket smelling faintly of warm baked apples.',
        [['Pick up the basket and climb steadily up the ladder', 'orchard'], ['Call out a polite "Hello!" up into the mist first', 'hello']]
      ],
      hello: [
        'A merry voice drifts down through the white fog: "Mind the fourth rung—it squeaks like a dormouse! Come on up, the sky-pears are just ripening!" A tiny golden leaf spirals gently down and lands right on your nose.',
        [['Climb up the ladder carrying the willow basket', 'orchard']]
      ],
      orchard: [
        'Pop! Your head breaks cleanly out of the fog into dazzling golden sunshine! Stretching across a rolling hill of pale mist grows an enchanted orchard of crystal-leafed trees bearing glowing apples, silver pears, and warm cinnamon plums. Waiting beside a cider press is a friendly squirrel wearing a green apron.',
        [['Offer to help gather the glowing golden apples', 'apples'], ['Walk down the sunlit lane to see the silver pear trees', 'pears']]
      ],
      apples: [
        'The golden apples float gently off their twigs the moment you hold your basket underneath, humming a soft musical chord as they land! Only one particularly plump apple is floating stubbornly out of reach above the highest sunlit branch.',
        [['Hum a gentle tune to coax the floating apple down', 'humApple'], ['Ask the squirrel to lend you his springy willow picker', 'picker']]
      ],
      pears: [
        'Among the shimmering silver pears sits a neat wooden bench where an old robin is painting tiny golden weather-maps onto pear leaves. "Each pear carries a good dream down into the valley," explains the robin kindly. "Would you like to help pack the basket or paint a new leaf-map?"',
        [['Help pack six shiny silver pears softly in dry moss', 'packPears'], ['Paint a cheerful little map of your own street on a leaf', 'paintLeaf']]
      ],
      humApple: [
        'As you hum your favourite bedtime melody, the plump golden apple bobs happily in rhythm and drifts straight into your waiting palms! Warm as a baked custard, it lights up the whole basket. The squirrel wraps two honey-cakes for your journey down, and the mist parts cleanly right back to your sunny garden gate.',
        []
      ],
      picker: [
        'With one graceful sweep of the willow pole, you cradle the golden apple safely down without bruising a single shimmer! The orchard cheers in a rustle of silver leaves, and the squirrel pours you a mug of sparkling warm apple juice before seeing you safely back down the squeaky wooden ladder.',
        []
      ],
      packPears: [
        'You tuck each glowing pear into a cosy moss nest so not one gets bumped on the descent. When you climb back down into the meadow, the morning fog has lifted completely—and sitting on your kitchen doorstep is a gleaming silver pear that makes the whole house smell of orchard sunshine.',
        []
      ],
      paintLeaf: [
        'Carefully you brush tiny golden roofs, your front gate, and the park swings onto the smooth leaf. The robin smiles, folds it into a swift paper dart, and sails it out over the valley! Back home that evening, you find the golden painted leaf tucked neatly on your windowsill, promising the very nicest dreams.',
        []
      ]
    }
  },
  {
    id: 'pocket-island',
    title: 'The Island in the Bath',
    start: 'bubbles',
    pages: {
      bubbles: [
        'You pour one extra splash of lavender bubble-bath under the warm tap, and up rises a towering snowy mountain of foam right in the middle of the tub! As the steam clears, you spot a tiny wooden jetty sticking out from the bubbles—and a yellow rubber duck wearing a miniature admiral\'s hat waving frantically at you!',
        [['Sail your floating soap-dish over to the bubble jetty', 'jetty'], ['Ask the admiral duck what all the waving is about', 'admiral']]
      ],
      admiral: [
        '"Ahoy, Giant Friend!" quacks Admiral Quack proudly. "The Great Bubble Regatta starts in three minutes, and the Sponge-Ferry has drifted behind the shampoo cliffs! Will you lend a gentle wave or steer the Soap-Dish Clipper?"',
        [['Make a smooth, gentle splash to float the Sponge-Ferry back', 'ferry'], ['Steer your Soap-Dish Clipper straight to the bubble jetty', 'jetty']]
      ],
      jetty: [
        'At the cosy bubble jetty, miniature toy boats of every colour are bobbing eagerly—a cork tugboat, a walnut-shell yacht, and a cheerful green plastic frog perched on a flannelette raft. "We need a fair-wind referee!" cheers the frog. "Who shall blow the starting breeze?"',
        [['Puff a gentle, steady starting breeze across the foam bay', 'breeze'], ['Build a shimmering foam archway for the finish line', 'archway']]
      ],
      ferry: [
        'With one careful, silky sweep of your palm, a smooth warm swell glides past the shampoo cliffs and carries the yellow Sponge-Ferry neatly back to harbour—without spilling a single drop on the bathmat! Everyone aboard honks tiny bubble-horns in salute.',
        [['Join the cheering fleet at the shimmering finish line', 'archway'], ['Crown Admiral Quack with a tiny foam rosette', 'rosette']]
      ],
      breeze: [
        'Whoooo—smooth and steady! All six miniature boats catch your gentle breeze at once, skimming across the lavender bay with sparkling bubble-wakes! Every single boat crosses the line in a joyful tie, and Admiral Quack declares it the kindest regatta ever sailed just before the bathwater grows cool.',
        []
      ],
      archway: [
        'Scooping two bright handfuls of foam, you sculpt a gleaming pearl-white archway from tap to soap-ledge! One by one, the walnut yacht, cork tugboat, and Admiral Quack glide proudly underneath to a chorus of happy splashes. When you wrap up in a warm fluffy towel afterwards, you can still smell lavender sea-spray.',
        []
      ],
      rosette: [
        'You dab a neat starry tuft of bubbles right onto the admiral\'s yellow cap, and he puffs his chest so proudly he squeaks twice! The whole bathtub fleet forms a bright floating parade around your knees until it is time to pull the plug—and Admiral Quack winks from the shelf, ready for tomorrow\'s voyage.',
        []
      ]
    }
  }
];
