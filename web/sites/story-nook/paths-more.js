// 6 more choose-your-own-adventure stories for Blanket Fort's Story Nook.
export const MORE_PATHS_1 = [
  {
    id: 'cloud-balloon',
    title: 'The Hot-Air Balloon in the Orchard',
    start: 'orchard',
    pages: {
      orchard: [
        'At the far end of the apple orchard, tied neatly to the oldest tree, floats a striped red-and-gold hot-air balloon. Its wicker basket bobs just above the clover. Perched on the rim is a plump grey pigeon wearing brass goggles and holding a tiny brass compass.',
        [['Climb into the basket and say hello', 'basket'], ['Ask the pigeon where the balloon goes', 'pigeon']]
      ],
      pigeon: [
        '"Wherever the wind remembers," says the pigeon crisply, tapping the compass. Instead of North, South, East, and West, the dial reads: SOMEWHERE NICE, SOMEWHERE QUIET, SOMEWHERE SWEET, and HOME FOR TEA. "Need a ballast-keeper. Are you coming?"',
        [['Hop in and aim for Somewhere Sweet', 'sweet'], ['Hop in and aim for Somewhere Quiet', 'quiet']]
      ],
      basket: [
        'The basket smells of wicker, warm apples, and adventure. The burner gives a polite golden whoosh, the rope unties itself in a neat bow, and up you drift above the treetops! Beneath you, the whole valley looks like a patchwork quilt. Ahead lie two drifting clouds: one shaped like a giant meringue, and one shaped like a sleeping cat.',
        [['Steer towards the meringue cloud', 'sweet'], ['Steer towards the sleeping-cat cloud', 'quiet'], ['Let the compass choose on its own', 'compass']]
      ],
      sweet: [
        'You drift right up to the meringue cloud, and sure enough, it is warm and smells of vanilla and toasted sugar! A flock of sky-sparrows is baking tiny cloud-scones on a flat silver platter. "Just in time!" chirps the head sparrow. "We\'re short of jam!"',
        [['Offer an apple from the orchard', 'appleJam'], ['Help them shape cloud-buns instead', 'cloudBuns']]
      ],
      quiet: [
        'The sleeping-cat cloud is soft as goose-down and hums like a distant kettle. Curled in the hollow of its paws sits an old cloud-shepherd mending a rainbow with coloured wool. "Careful," she whispers with a smile. "I\'ve nearly finished the blue stripe."',
        [['Help thread the indigo wool', 'rainbow'], ['Ask to borrow her sky-telescope', 'telescope']]
      ],
      compass: [
        'The brass needle spins three times, ticks cheerfully, and points straight UP—to a tiny floating island with a brass mailbox and a swingset hung from a crescent moon. The pigeon salutes. "Ah! Post Office of Forgotten Wishes!"',
        [['Check inside the brass mailbox', 'mailbox'], ['Try one push on the moon-swing', 'swing']]
      ],
      appleJam: [
        'You slice your orchard apple with the pigeon\'s butter knife and stir it into a warm silver bowl. The cloud-scones turn golden pink and taste of autumn picnics. The sparrows cheer so loudly that a gentle shower of icing sugar falls on the village below. When the balloon sets you softly back in the orchard, you still have a warm paper bag of sky-scones for tea.',
        []
      ],
      cloudBuns: [
        'Your cloud-buns come out slightly lopsided—one looks like a hedgehog and another like a teapot—and the sparrows declare them the finest sculptures of the season. They pin a tiny silver whisk to your lapel as an honorary Sky Baker. As you float home, the pigeon admits he has never eaten so well on a Tuesday.',
        []
      ],
      rainbow: [
        'Your fingers are nimble with the indigo yarn, and together you tie the final neat knot. The cloud-shepherd shakes the rainbow out like a picnic rug, and it arcs shimmering from the hilltop straight to your garden gate! You slide gently down beside it in the balloon, and all week long, everything in your garden blooms a little brighter.',
        []
      ],
      telescope: [
        'Through the brass lens, you can see marvellous distant things: a whale waving in the bay, a squirrel finding its lost walnut, and your own kitchen window where somebody is just putting the kettle on. "The best part of travelling high," says the shepherd softly, "is seeing how cosy home looks from up here." You drift gently down just as the toast pops up.',
        []
      ],
      mailbox: [
        'Inside sits one unstamped envelope with your own handwriting from three years ago: "I wish I could see over the clouds." The pigeon stamps it DELIVERED with a tiny brass moon. "Look around," he coos warmly. You look out across the sea of golden clouds, laughing, and ride home with the stamped envelope safe in your pocket.',
        []
      ],
      swing: [
        'The pigeon gives you one mighty wing-push, and you swing so high that your boots brush a daytime star, which chimes like a glass bell. Every time you swing forward, you feel braver; every time you swing back, you feel calmer. By the time the balloon drifts back to the apple tree, your pockets are full of star-chime echoes.',
        []
      ]
    }
  },
  {
    id: 'clockwork-bakery',
    title: 'Midnight at the Clockwork Bakery',
    start: 'window',
    pages: {
      window: [
        'Walking home late from your aunt\'s house, you pass Mr Pippin\'s Clockwork Bakery. The shop is supposed to be closed—yet golden light spills beneath the door, brass gears are ticking a lively polka, and something smells gloriously of ginger and butter.',
        [['Tap gently on the frosted glass', 'tap'], ['Peek through the letterbox', 'peek']]
      ],
      tap: [
        'The brass handle turns by itself, and out peeks a gingerbread baker wearing a tiny folded paper chef\'s hat. "Oh, good!" she pipes. "Are you the extra pair of tall hands? The Moon\'s birthday cake is in twelve tiers and we cannot reach the top!"',
        [['Tie on an apron and help with the cake', 'cake'], ['Ask how the bakery came alive', 'gears']]
      ],
      peek: [
        'Through the brass slot you see an extraordinary sight: three flour-dusted mice are steering a wind-up whisk across a mixing bowl like a paddle steamer, while a row of sugar-biscuit soldiers marches neatly into the cooling rack. Suddenly one mouse waves straight at your nose! "Door\'s open! Mind the flour!"',
        [['Slip quietly inside to meet the mice', 'mice'], ['Call through the slot to ask what they are baking', 'cake']]
      ],
      cake: [
        'In the middle of the oak table stands a magnificent cake frosted like a starry night sky, with spun-sugar comets around the rim. Only the very top tier is bare. "We need a centrepiece before twelve chimes!" cries the gingerbread baker. Beside you sit a jar of silver sugar-stars and a tray of cinnamon-crumb owls.',
        [['Crown the cake with a spinning sugar-star mobile', 'starCrown'], ['Arrange a choir of cinnamon owls on top', 'owlChoir']]
      ],
      gears: [
        '"Every clockwork mixer keeps a bit of the baker\'s cheer wound up inside its springs," explains the gingerbread baker proudly. "Once a year, when the big kitchen clock strikes half past eleven, we unwind all that cheer at once!" Just then, the great brass oven gives a shy hiccup and stops turning its tray.',
        [['Wind the brass key on the oven\'s side', 'windOven'], ['Sing a baking song to encourage it', 'bakeSong']]
      ],
      mice: [
        'The mice hand you a spoon the size of an oar and invite you aboard the Mixing-Bowl Clipper! "We\'re hunting for the missing pinch of cardamom," squeaks Captain Whisker, squinting at a floury treasure map. "Last seen near the Spice Shelf Alps or inside the Teacup Tunnel!"',
        [['Climb up to the Spice Shelf Alps', 'spiceAlps'], ['Search the Teacup Tunnel', 'teacupTunnel']]
      ],
      starCrown: [
        'You balance the delicate sugar-stars on a pretzel mast and give them a gentle spin. As midnight chimes, the skylight swings open and a cool shaft of silver moonlight rests right on the cake! Every tiny star gleams back at the sky. The gingerbread baker gifts you a pocket-sized butter biscuit that never goes stale, and you skip home under a remarkably cheerful moon.',
        []
      ],
      owlChoir: [
        'You place seven tiny cinnamon owls in a neat circle around the top tier, tilting their almond wings just so. When the clock strikes twelve, they give one crisp, crunchy "Hoo-hoo!" in perfect harmony! Outside, a real barn owl hoots back from the church steeple. You get the first corner slice—warm, spicy, and tasting faintly of midnight magic.',
        []
      ],
      windOven: [
        'Three smooth turns of the brass key and—tick, whirr, ding!—the oven beams warmly and pops out a tray of honey-crescent buns shaped like tiny moons. The whole bakery breaks into applause with wooden spoons. Mr Pippin never knows why his oven runs so smoothly all winter, though he leaves an extra honey bun on the counter every Friday, just in case.',
        []
      ],
      bakeSong: [
        'You hum the cheerful tune you sing when stirring pancake batter. Slowly, the brass gears catch the beat—click-clack, whirr-pat!—and soon the whole kitchen is dancing in time, whisking cream and dusting icing sugar like snow. The oven bakes the lightest sponge in history, and you dance all the way home down the quiet street.',
        []
      ],
      spiceAlps: [
        'Behind the towering jar of nutmeg you discover the silver cardamom tin—plus a tiny lost brass thimble that Captain Whisker has been missing since April! With cardamom added, the birthday cake smells so splendid that even the neighbourhood cats sit politely on the doorstep purring. The mice salute you as First Mate of the Pantry.',
        []
      ],
      teacupTunnel: [
        'Inside the row of stacked blue teacups you find not only the cardamom spoon, but a sleepy sugar-mouse who had curled up for a nap on a saucer! You wake her gently with a crumb of shortbread, bring both back to the table, and share the finest midnight cocoa ever poured from a clockwork kettle.',
        []
      ]
    }
  },
  {
    id: 'library-ship',
    title: 'The Sunken Bookshop',
    start: 'harbour',
    pages: {
      harbour: [
        'At the very lowest tide of the year, when the harbour water pulls back past the old seaweed rocks, a neat flight of stone steps appears where nobody remembers seeing steps before. At the bottom glows a round brass porthole with a painted sign: INK & BARNACLE BOOKS — OPEN UNTIL HIGH TIDE.',
        [['Walk down the stone steps and ring the brass bell', 'shop'], ['Peer through the round porthole first', 'porthole']]
      ],
      porthole: [
        'Inside is a warm, completely dry curved room lined with driftwood bookshelves! Sunlight filters green and gold through the glass dome overhead while curious silver fish swim past the ceiling. Behind the desk sits an octopus wearing three pairs of reading glasses, shelving novels four at a time.',
        [['Go in and introduce yourself', 'shop'], ['Wave at the silver fish swimming overhead', 'fishWave']]
      ],
      fishWave: [
        'The fish shimmer and spell out WELCOME in neat silvery loops! The brass door swings open with a friendly hiss of sea breeze, and the octopus beckons with two polite tentacles. "Step in quickly, young reader—I\'ve just brewed kelp-blossom tea!"',
        [['Step inside and browse the Adventure Shelf', 'adventureShelf'], ['Step inside and browse the Sea-Map Cabinet', 'mapCabinet']]
      ],
      shop: [
        '"Welcome to Ink & Barnacle!" beams the octopus, adjusting his middle pair of spectacles. "We keep all the stories that fell out of sailors\' pockets, plus a few written by particularly thoughtful crabs. What sort of book are you looking for today?"',
        [['A story nobody has finished yet', 'adventureShelf'], ['A map of secret islands', 'mapCabinet'], ['Something quiet for a rainy afternoon', 'quietBook']]
      ],
      adventureShelf: [
        'The octopus slides out a leather-bound book fastened with a mother-of-pearl clasp. Half the pages are full of neat blue ink about a clever seal sailing a wooden tub; the other half are completely blank! "The author got distracted by a picnic in 1912," sighs the octopus. "It\'s been waiting for an ending."',
        [['Write a brave ending with the octopus\'s quill', 'writeEnd'], ['Draw a picture of the seal\'s harbour instead', 'drawEnd']]
      ],
      mapCabinet: [
        'Inside the brass-handled drawer lies a rolled chart painted on waterproof sailcloth. One little island is marked with a gold shell and the words: THE COVE WHERE LOST MARBLES WASH ASHORE. Beside it is a tiny folded paper diving bell.',
        [['Ask the octopus about the Marble Cove', 'marbleCove'], ['Trade one of your own stories for the chart', 'tradeStory']]
      ],
      quietBook: [
        'From the highest shelf, the octopus reaches down a small velvet book that hums softly when held to your ear. "This one reads itself in the voice of gentle waves," he whispers. "It also has a bookmark made of real sea-glass."',
        [['Sit on the starfish cushion and listen', 'waveListen'], ['Ask if you may borrow it for a week', 'borrowBook']]
      ],
      writeEnd: [
        'You dip the quill in shimmering sea-ink and write three lively paragraphs in which the clever seal finds a cosy bay, opens a driftwood café, and invites all the seagulls for warm scones. The moment you dot the last sentence, the book glows soft aquamarine and purrs happily! The octopus stamps your wrist MEMBER #1 and promises the steps will always appear whenever you need a new chapter.',
        []
      ],
      drawEnd: [
        'You sketch a curving harbour, a striped lighthouse, and the seal waving happily from a wooden tub. As the ink dries, tiny painted ripples begin to sparkle right on the page! The octopus frames a copy behind the counter and sends you back up the stone steps before the tide turns, carrying a pocketful of smooth blue sea-glass.',
        []
      ],
      marbleCove: [
        '"Why, that\'s just around the headland!" laughs the octopus, and lends you his brass lantern. Sure enough, tucked behind the next low rock pool sits a glittering crescent of pebbles mixed with dozens of swirled glass marbles washed smooth by the sea. You take just one—a swirl of green and gold—and leave a shiny painted stone in its place.',
        []
      ],
      tradeStory: [
        'You tell the octopus your very best true story about the day your dog chased a rolling pumpkin down the hill. He laughs so hard all eight arms clap in different rhythms! Happily, he rolls up the chart and ties it with golden seaweed twine. It hangs on your bedroom wall now, and on windy nights the tiny painted compass needle still points towards adventure.',
        []
      ],
      waveListen: [
        'You curl up on the plump starfish cushion while overhead a slow sea turtle glides across the glass dome like a shadow-cloud. The book whispers of coral gardens, singing whales, and warm summer sand until every worry in your head dissolves like sea foam. When the tide bell rings, you climb back into the afternoon feeling lighter than a gull\'s feather.',
        []
      ],
      borrowBook: [
        '"Of course!" says the octopus, stamping the slip DUE BACK NEXT SPRING TIDE. "No late fees—only a polite thank you to the sea." All week long, whenever bedtime feels fidgety, you open the velvet cover, hear the hush of friendly waves, and drift straight off to sleep.',
        []
      ]
    }
  },
  {
    id: 'pocket-train',
    title: 'The Miniature Railway of Moss Hollow',
    start: 'ticket',
    pages: {
      ticket: [
        'Beside the stone birdbath at the bottom of the garden, you spot a shiny brass ticket punched with a tiny five-pointed star. No sooner do you pick it up than a silver whistle goes peep-peep! Around the rhubarb leaves puffs a gleaming green steam engine—just big enough for you to sit comfortably in the cosy velvet carriage behind it.',
        [['Show your ticket and step aboard', 'board'], ['Ask the driver where the line goes', 'driver']]
      ],
      driver: [
        'The driver is a cheerful hedgehog in a striped cap and shiny spectacles. "Moss Hollow Express!" he announces proudly. "Stopping at Fern Junction, Dewdrop Bay, and the Hedgehog Tea Rooms. Mind the clover!"',
        [['Climb into the front observation seat', 'board'], ['Ask if you can help shovel tiny acorns in the cab', 'cab']]
      ],
      board: [
        'The velvet bench is warm and smells of pine needles. Chuff-chuff-chuff! You glide smoothly under the archway of foxgloves and into a sunlit woodland glen you never knew lay behind the garden fence. Soon the tracks fork neatly in two directions: left towards twinkling water, and right towards a tall mossy hill.',
        [['Take the left track to Dewdrop Bay', 'bay'], ['Take the right track up Acorn Ridge', 'ridge']]
      ],
      cab: [
        'The hedgehog driver hands you a miniature brass shovel and a spare striped cap. "Steady on the steam gauge!" he grins. You puff cheerfully through the Mint-Leaf Tunnel, smelling fresh peppermint all the way, until the track reaches a little signal box where a dormouse is waving a green lantern.',
        [['Stop to chat with the signal dormouse', 'signal'], ['Give two merry whistles and roll on to the Tea Rooms', 'tearoom']]
      ],
      bay: [
        'Dewdrop Bay is a crystal-clear garden pond ringed with smooth pebbles and miniature paper jetties. A fleet of walnut-shell ferries is waiting for the express train\'s postbag! A frog harbourmaster bows deeply. "Welcome, traveller! Care for a crossing to Lily-Pad Island, or a look in the Pebble Museum?"',
        [['Sail across to Lily-Pad Island', 'lilyIsland'], ['Visit the Pebble Museum', 'pebbleMuseum']]
      ],
      ridge: [
        'Chug-chug-chug up the winding mossy slope! At the summit stands a tiny wooden lookout tower with a brass bell and a view across seven gardens, two orchards, and a winding blue ribbon of brook. A family of squirrels is laying out a picnic of roasted chestnuts.',
        [['Ring the summit bell once', 'summitBell'], ['Join the squirrels\' chestnut picnic', 'picnic']]
      ],
      signal: [
        'The dormouse has been trying all morning to untangle the signal string, which a mischievous breeze knotted into a figure-eight. With your nimble fingers, it takes ten seconds! Gratefully, the dormouse hands you a tiny golden lantern charm and switches the points to the Secret Strawberry Siding.',
        [['Roll down the Secret Strawberry Siding', 'strawberry']]
      ],
      tearoom: [
        'The Hedgehog Tea Rooms sit beneath an enormous toadstool awning, strung with buttercup lamps. You are served warm honey-drop scones on a real daisy-painted saucer and a thimbleful of sweet apple juice. When the return train puffs you gently back beside the birdbath, you feel as though you\'ve been on a week-long holiday in half an hour.',
        []
      ],
      lilyIsland: [
        'The walnut-shell ferry glides across mirror-calm water while dragonflies skim overhead like stained-glass aeroplanes. On Lily-Pad Island you hear the pond frogs rehearsing a cheerful evening jig and learn three new riddles from a wise pond-skater. The train waits patiently at the jetty to carry you home before dusk.',
        []
      ],
      pebbleMuseum: [
        'Every exhibit is a marvel: a white stone shaped exactly like a duck, a shiny grey pebble with a ring all the way round it, and an ancient fossil fern no bigger than a fingernail. You donate a smooth striped marble from your pocket, and the frog curator puts your name on a neat bark plaque beside it!',
        []
      ],
      summitBell: [
        'Ting-a-ling! The clear brass chime echoes softly across all seven gardens, and down in the valley, every wind-chime and robin answers back! The hedgehog driver beams. "That\'s the signal that it\'s a fine afternoon for everyone." You coast smoothly downhill all the way back to the rhubarb patch.',
        []
      ],
      picnic: [
        'You share toasted chestnuts, blackberry jam, and stories about what the world looks like from full human height. The squirrels are amazed that clouds aren\'t made of dandelion fluff. As the sun turns apricot, the Moss Hollow Express puffs you safely home with a warm chestnut tucked in your palm.',
        []
      ],
      strawberry: [
        'Down the hidden curved track grows a sun-warmed patch of wild woodland strawberries, each no bigger than a pearl and sweeter than summer jam! You and the hedgehog driver pick a tiny woven basketful to share with the whole railway crew—and keep your star-punched brass ticket for the next sunny afternoon.',
        []
      ]
    }
  },
  {
    id: 'treehouse-sky',
    title: 'The Treehouse Above the Clouds',
    start: 'ladder',
    pages: {
      ladder: [
        'Overnight, the old oak tree in the park grew one extra branch—straight up through the morning mist. Hanging down within easy reach is a sturdy rope ladder with wooden rungs painted sky-blue and a small tag tied to the bottom step: MIND YOUR HAT. TEA AT FOUR.',
        [['Climb up the blue rope ladder', 'clouds'], ['Give the rope a polite tug first', 'tug']]
      ],
      tug: [
        'A tiny brass bell jingles somewhere high above the leaves, and a wicker basket lowers smoothly down on a pulley! Inside sits a cosy woollen scarf, two ginger biscuits, and a note: "Gets breezy past the crows\' nest! Hop in or climb on up!"',
        [['Ride up inside the wicker basket', 'clouds'], ['Put on the scarf and climb the ladder', 'clouds']]
      ],
      clouds: [
        'You pop out above a fluffy white ocean of sunlit clouds—and gasp! Woven among the high oak boughs sits a whole village of wooden treehouses linked by swaying rope bridges, bright bunting flags, and little brass speaking-tubes. A girl in an aviator cap waves from the bridge. "New visitor! Want to see the Cloud Observatory or the Kite Workshop?"',
        [['Cross the bridge to the Cloud Observatory', 'observatory'], ['Follow the ribbons to the Kite Workshop', 'kites'], ['Peek into the Acorn Kitchen', 'kitchen']]
      ],
      observatory: [
        'Inside the round domed treehouse, a friendly barn owl and an inventor in a stripy jumper are charting cloud shapes on big rolls of blue paper. "Look!" whispers the inventor. "A very rare cumulus shaped like a grand piano is drifting past! Shall we catch a note from it or chart its journey?"',
        [['Hold out the brass sound-catcher horn', 'pianoCloud'], ['Help draw it in the Great Cloud Atlas', 'cloudAtlas']]
      ],
      kites: [
        'The Kite Workshop is a rainbow of tissue paper, bamboo sticks, and spools of silver twine. A cheerful badger is stitching tails onto a kite shaped like a smiling whale. "Lost kites from all over town float up here!" she laughs. "We mend their strings and send them dancing again."',
        [['Help launch the whale kite into the breeze', 'whaleKite'], ['Build a tiny lantern kite of your own', 'lanternKite']]
      ],
      kitchen: [
        'The Acorn Kitchen smells of warm honey toast and cinnamon tea. A teapot on a wooden pulley slides happily across a clothesline to serve the neighbouring treehouses! "Care to be the Tea-Line Express Conductor?" asks the cook, handing you a polished wooden brake handle.',
        [['Send the honey-tea trolley down the zip-line', 'teaLine'], ['Help butter a tower of cloud-crumpets', 'crumpets']]
      ],
      pianoCloud: [
        'You lean the brass horn into the sunlit breeze, and out floats the sweetest three-note lullaby anyone has ever heard! The owl ruffles his feathers happily, and every bunting flag in the village flutters in time. When you climb back down to the park, you can still hum those exact three notes whenever you want a peaceful moment.',
        []
      ],
      cloudAtlas: [
        'You sketch the grand-piano cloud carefully, complete with fluffy keys and a tiny puff-cloud stool. The inventor writes your name underneath in neat gold ink: DISCOVERED TODAY. Before you descend, he gifts you a pocket magnifying glass that makes even ordinary puddles look full of sky.',
        []
      ],
      whaleKite: [
        'Up, up, up soars the smiling whale kite, swimming gracefully through the blue air while its patchwork tail ripples like waves! Down in the park far below, children point up and cheer. The badger cheers too, and lets you keep the lucky brass spool for your own windy days.',
        []
      ],
      lanternKite: [
        'With gold paper and two thin twigs, you craft a small star-shaped lantern kite. As afternoon turns lavender, it glows softly on its string like a friendly firefly. When you climb down the rope ladder at four-thirty, your little kite floats neatly down beside you, ready to hang above your bed.',
        []
      ],
      teaLine: [
        'Zzzzzip! Away sails the copper teapot across three swaying bridges, ringing its tiny brass bell so every neighbour pops out with a mug! Not a single drop spills. Everybody raises their teacups to the new Express Conductor, and you climb home with a warm tummy and a gold-star tea ticket.',
        []
      ],
      crumpets: [
        'Cloud-crumpets turn out to be extraordinarily bouncy—one hops right off the plate and has to be caught with a jam spoon! By four o\'clock the whole treehouse village gathers on the central oak deck for the merriest picnic above the sky. You descend just before sunset, still smelling faintly of warm honey and high breezes.',
        []
      ]
    }
  },
  {
    id: 'music-box',
    title: 'Inside the Grand Music Box',
    start: 'box',
    pages: {
      box: [
        'On the parlour mantelpiece sits Great-Aunt Clara\'s carved mahogany music box. Usually you wind the brass key clockwise and listen to a tinkling waltz. Today, by accident, you give the key one gentle turn backwards. Click! The velvet lining slides open, revealing a tiny spiralling brass staircase lit by warm golden notes.',
        [['Step carefully down the brass staircase', 'meadow'], ['Drop a tiny paper boat down to test the air', 'paperTest']]
      ],
      paperTest: [
        'Your paper boat floats gently down on a breeze that smells of rosin and polished wood—and a tiny voice calls up from below: "Ahoy! Lovely origami! Do come down, the orchestra is tuning up!"',
        [['Descend the spiral steps into the melody', 'meadow']]
      ],
      meadow: [
        'You step out into a shimmering golden valley inside the music box! Rolling hills of velvet hum like cellos, silver streams tinkle like glockenspiels, and in the centre stands a grand brass cylinder studded with tiny gleaming pins. Two figures greet you: a painted wooden ballerina in a silver tutu, and a tin flute-player sitting on a tuning fork.',
        [['Walk with the ballerina to the Waltzing Woods', 'woods'], ['Chat with the flute-player by the Brass Cylinder', 'cylinder']]
      ],
      woods: [
        'In the Waltzing Woods, every birch tree sways in neat three-four time, and leaves rustle like soft brush-drums. The ballerina looks worried. "One of the springtime notes rolled off its stave this morning," she sighs. "Without B-flat, the waltz always pauses right before the twirl!"',
        [['Listen carefully beneath the mossy ferns', 'ferns'], ['Ask the singing robins in the canopy', 'robins']]
      ],
      cylinder: [
        'The flute-player taps his silver tuning fork—ping!—and smiles. "Every time somebody winds the box upstairs, we put on a concert. Only lately we\'ve played the same tune four thousand times! Would you help us compose a brand-new bar for the chorus?"',
        [['Hum a jaunty marching tune', 'march'], ['Hum a cosy bedtime lullaby', 'lullaby']]
      ],
      ferns: [
        'Tucked snugly inside a curled fern frond sits a tiny round golden note, blinking shyly because it was tired of hopping so fast. You lift it gently onto your palm and promise to tell the orchestra to play a tiny bit slower. The ballerina twirls with joy, and the restored waltz sounds warmer and kinder than ever before.',
        []
      ],
      robins: [
        'The robins hadn\'t stolen B-flat at all—they were giving it a piggyback ride so it could see over the treetops! They swoop down in a musical arc and set it neatly back on the silver stave. In thanks, the ballerina teaches you a proper curtsey and bow, and when you climb back out of the parlour box, the tune plays with an extra happy trill.',
        []
      ],
      march: [
        'You tap out a bright, bouncy rhythm, and the tin flute-player sets tiny new golden pins along a spare rim of the cylinder! Suddenly wooden soldiers, velvet mice, and brass beetles are all marching cheerfully around the meadow in a grand parade. Next time Great-Aunt Clara opens the box, she blinks in delight at the lively new encore!',
        []
      ],
      lullaby: [
        'You hum a slow, rocking melody like gentle rain on a windowpane. The silver glockenspiel streams pick up the harmony, and the velvet hills sigh softly underneath. Every creature inside the music box yawns contentedly and waves goodbye as you climb the brass stairs—and whenever you wind the box at bedtime now, it plays your very own lullaby.',
        []
      ]
    }
  }
];
