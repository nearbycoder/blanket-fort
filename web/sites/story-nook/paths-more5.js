// 6 more choose-your-own-adventure stories for Blanket Fort's Story Nook (part 5).
export const MORE_PATHS_5 = [
  {
    id: 'clockwork-greenhouse',
    title: 'The Clockwork Conservatory',
    start: 'gate',
    pages: {
      gate: [
        'Behind the ivy wall of the botanical gardens stands a tall curved glass conservatory ticking softly like a grandfather clock! Through its misty glass panes gleam giant brass sunflowers slowly turning their golden petals to follow warm indoor sun-lamps. A brass plaque reads: SPRING REHEARSAL IN PROGRESS — HELPERS WELCOME.',
        [['Push open the warm arched glass door and step inside', 'atrium'], ['Walk along the mossy outer path to peek into the Clockwork Boiler Shed', 'boiler']]
      ],
      boiler: [
        'Inside the snug timber Boiler Shed, gentle puffs of mint-scented steam turn three gleaming copper waterwheels! Perched on a brass pipe sits a friendly robin wearing tiny copper spectacles. "Oh splendid!" chirps the robin. "The Spring-Chime gear needs one drop of lavender oil, or else the glass conservatory\'s singing tulips will sleep right through April!"',
        [['Carefully oil the gleaming copper Spring-Chime gear', 'oilGear'], ['Carry the robin\'s neat brass key inside the conservatory atrium', 'atrium']]
      ],
      atrium: [
        'Inside, warm tropical air smells of cinnamon ferns and orange blossom! Winding brass vines tick merrily up the iron pillars, and at the centre stands Professor Sprocket—a cheerful tortoise in a green linen waistcoat holding a tiny brass watering-can. "Just in time!" he beams. "Our mechanical Rainbow Orchid needs either a tune played on the Glass Xylophone or a gentle cloud-mist from the Copper Sprinklers!"',
        [['Play a bright gentle melody on the crystal Glass Xylophone', 'xylophone'], ['Turn the shiny brass wheel for the Copper Cloud-Sprinklers', 'sprinklers']]
      ],
      oilGear: [
        'One tiny drop of fragrant lavender oil glides smoothly onto the copper gear teeth—whirrrr-chime! Immediately a chorus of golden bells echoes across the glass dome, and rows of mechanical tulips bloom open in velvety crimson and gold! The spectacled robin salutes crisply and presents you with a tiny brass sunflower pin.',
        [['Step inside the conservatory to see the blooming tulips close up', 'tulipBloom'], ['Ring the warm greenhouse tea-bell to celebrate with Professor Sprocket', 'teaGarden']]
      ],
      xylophone: [
        'You tap the shimmering crystal bars gently—ting, tong, shimmer! Each clear note floats up into the misty glass dome like a soap bubble, and right before your eyes the giant Rainbow Orchid unfurls seven gleaming clockwork petals that spin slowly like a music box! Every fern sways in time, and Professor Sprocket claps both scaly paws in delight. Walking home through the park, you swear you can still hear the crystal melody humming in the spring breeze.',
        []
      ],
      sprinklers: [
        'You give the shiny brass sprinkler-wheel two smooth turns. Pssshhhh! A soft warm cloud of silver mist drifts down across the orchids, catching the sun-lamps to paint a breathtaking miniature rainbow right inside the conservatory! The Rainbow Orchid chimes a joyful golden chord, and Professor Sprocket gifts you a tiny pocket vial of rainbow dew to water your windowsill plants at home.',
        []
      ],
      tulipBloom: [
        'Rows of singing brass-and-velvet tulips nod politely as you stroll down the warm gravel aisle, humming a rich spring lullaby that smells faintly of honey and rain! Professor Sprocket stamps your notebook with a golden clockwork bee before opening the sunny garden gate onto your own street.',
        []
      ],
      teaGarden: [
        'Beneath a humming copper lemon tree, you, Professor Sprocket, and the spectacled robin share warm ginger biscuits and sweet mint tea poured from a whistling brass teapot! When it is time to head home, Professor Sprocket hands you a gleaming seed-packet labelled CLOCKWORK DAISIES — PLANT WITH KINDNESS.',
        []
      ]
    }
  },
  {
    id: 'lantern-canal',
    title: 'The Floating Lantern Canal',
    start: 'bridge',
    pages: {
      bridge: [
        'At twilight, when you lean over the curved stone footbridge in Willow Park, the narrow duck-stream below has magically widened into a gleaming moonlit canal! Hundreds of warm paper lanterns drift gently across the dark water, and moored at the stone steps bobs a painted cedar gondola with red velvet cushions.',
        [['Step down the stone stairs and climb aboard the painted gondola', 'gondola'], ['Walk along the lantern-lit towpath toward the Paper-Lantern Workshop', 'workshop']]
      ],
      gondola: [
        'At the stern stands a dignified otter wearing a striped gondolier\'s shirt and holding a smooth cedar oar. "Evening, passenger!" he bows warmly. "Tonight is the River-Star Festival! Shall we glide under the Whispering Willow Arch, or steer toward the Floating Music Barge?"',
        [['Glide peacefully beneath the Whispering Willow Arch', 'arch'], ['Steer toward the glowing Floating Music Barge', 'barge']]
      ],
      workshop: [
        'Inside the waterside shed, shelves glow with folded silk lanterns shaped like swans, crescents, and plump river-frogs! A gentle badger painter dips a soft brush in gold ink. "One last festival lantern still needs finishing," she smiles. "Would you like to paint a soaring silver crane or a cosy smiling moon?"',
        [['Paint a graceful silver crane across the silk lantern', 'craneLantern'], ['Paint a warm smiling crescent moon in gleaming gold ink', 'moonLantern']]
      ],
      arch: [
        'Hanging willow curtains brush softly past your shoulders like green ribbons as hundreds of golden fireflies lift lazily from the moss! Halfway beneath the stone arch floats a shy little origami swan-lantern whose tiny paper sail has snagged on a trailing ivy vine.',
        [['Reach out gently to free the snagged origami swan-lantern', 'freeSwan'], ['Call softly to the otter gondolier to scoop it aboard for a cozy repair', 'mendSwan']]
      ],
      barge: [
        'Moored in the wide shimmering basin is a curved cedar barge lit by fifty amber paper globes! On deck, three squirrels play soft wooden fiddles while a wise hedgehog conducts with a dandelion stem. The conductor spots your boat and waves warmly! "Our grand finale needs either a gentle bell-ringer or a lantern-releaser!"',
        [['Hop aboard to ring the sparkling silver festival hand-bell', 'bellRinger'], ['Stay on the bow to launch the bright golden wish-lanterns', 'wishLaunch']]
      ],
      craneLantern: [
        'Your silver crane glides cleanly across the glowing silk! Together with the badger painter, you set the warm lantern afloat on the dark mirror-canal—and instantly a dozen little paper boats fall into line behind it like ducklings! As dusk softens into bedtime, you stroll home over the stone bridge carrying a tiny folded crane tucked warmly in your mitten.',
        []
      ],
      moonLantern: [
        'Your golden smiling moon glows so warmly that even the real moon overhead seems to wink back in approval! Floating out into the centre of the canal, your lantern illuminates a whole school of leaping silver minnows. The badger gifts you a tiny bottle of shimmering gold watercolour ink to keep beside your sketchbook.',
        []
      ],
      freeSwan: [
        'With feather-light fingers you slip the ivy leaf neatly off the paper wing. The origami swan bobs gratefully twice, lifts cleanly on a warm evening breeze, and leads the whole glowing river parade right beneath the starry bridge! The otter gondolier tips his straw hat in salute as he glides you smoothly back to your own park steps.',
        []
      ],
      mendSwan: [
        'The otter steadies the gondola while you smooth the tiny paper crease cleanly flat again and tuck a glowing amber candle-spark back inside. When you set the mended swan softly upon the ripples, it trails shimmering golden rings all across the canal—and the otter presents you with a miniature carved cedar oar-charm for good seamanship.',
        []
      ],
      bellRinger: [
        'Ting-shimmer-ting! Your steady silver hand-bell weaves pure magic right through the squirrels\' gentle fiddle waltz, echoing calmly across every garden and rooftop along the valley! When the final warm note fades into the starry sky, the otter rows you gently home under a canopy of drifting golden reflections.',
        []
      ],
      wishLaunch: [
        'One by one, you lift twelve warm golden lanterns onto the silky water, whispering a kind wish for every friend you know! The glowing river turns into a winding Milky Way drifting peacefully toward the horizon—and back on dry land, you climb into bed feeling calmer and brighter than ever before.',
        []
      ]
    }
  },
  {
    id: 'cloud-post-office',
    title: 'The Post Office in the Clouds',
    start: 'ladder',
    pages: {
      ladder: [
        'Standing neatly in the middle of the sunny meadow is a tall red postbox—only today a shiny brass spiral staircase winds straight up from its rounded roof into a plump golden cumulus cloud! At the bottom step hangs a neat canvas post-bag marked: URGENT SKY-MAIL — JUNIOR COURIER NEEDED.',
        [['Sling the canvas post-bag over your shoulder and climb the brass stairs', 'sorting'], ['Knock politely on the red postbox\'s little iron letter-slot first', 'postbox']]
      ],
      postbox: [
        'Click! The small brass letter-slot flips cheerfully open and a polite sparrow in a neat blue cap peeks out! "Good morning!" she chirps. "A very important birthday parcel for the Moon has lost its address tag—hurry right upstairs to the Cloud Sorting Hall and tell Chief Postmaster Barnaby!"',
        [['Thank the sparrow and hurry straight up into the Cloud Sorting Hall', 'sorting']]
      ],
      sorting: [
        'At the top of the stairs stretches a breathtaking sunlit hall built entirely of springy white cloud-bricks and gleaming brass chutes! Paper aeroplanes zoom smoothly overhead carrying colourful envelopes, while Postmaster Barnaby—a kindly pelican in round spectacles—waves from a towering pigeonhole desk. "Splendid! Two sky-deliveries wait right now: a glowing Parcel of Laughter for Rainy Valley, or a Whisper-Telegram for the Western Wind!"',
        [['Deliver the glowing Parcel of Laughter down to Rainy Valley', 'valley'], ['Carry the silver Whisper-Telegram out to the Western Wind', 'westWind']]
      ],
      valley: [
        'You step onto a cushioned rainbow parcel-chute and glide gently down onto a floating cloud-balcony directly above Rainy Valley, where grey umbrellas are bobbing glumly through a drizzle. Inside your ribboned parcel rattle tiny shimmering silver giggles waiting to be released!',
        [['Untie the bright yellow silk ribbon to shower gentle giggles into the rain', 'giggleRain'], ['Fold the bright wrapping paper into a giant joyful kite above the rooftops', 'joyKite']]
      ],
      westWind: [
        'Walking out onto the breezy marble terrace at the far edge of the cloud, you find the Western Wind sitting cross-legged on a fluffy cumulus cushion, polishing his silver whistle and looking terribly bored. Your silver envelope hums softly in your hand!',
        [['Bow politely and hand over the shimmering Whisper-Telegram', 'handNote'], ['Ask if you may help polish his bright silver breeze-whistle first', 'polishWhistle']]
      ],
      giggleRain: [
        'Pop-shimmer-hee-hee! As the yellow ribbon slides loose, dozens of twinkling golden sparks tumble softly into the drizzle—turning ordinary grey raindrops into ticklish warm sun-shower sparkles! Down in Rainy Valley, every umbrella tilts back as children and grown-ups break into delighted laughter beneath a huge double rainbow. Postmaster Barnaby pins a gleaming Brass Wing Badge proudly onto your jumper!',
        []
      ],
      joyKite: [
        'Your huge sparkling kite dances proudly above the grey roofs, dipping and soaring in joyful loops until the drizzle stops completely just to watch! Every child in the valley waves up at your cloud-balcony, and Postmaster Barnaby sends you smoothly home down a soft slide of warm afternoon sunshine.',
        []
      ],
      handNote: [
        'The Western Wind reads the silver telegram and grins from ear to ear: "Aha! The dandelion clocks in Clover Meadow are finally ready to fly!" With one smooth, cheerful puff, he sends ten thousand white dandelion wishes floating gracefully across the sunny countryside—and whisks you gently right back down to your own grassy lawn with a neat sky-post stamp on your wrist.',
        []
      ],
      polishWhistle: [
        'With a soft cloud-cloth you polish the Western Wind\'s silver whistle until it shines like a rising star! Delighted by your care, he plays a gentle, breezy summer melody that fills every sailboat\'s sails along the coast and drifts you feather-soft straight back home to your porch steps in time for tea.',
        []
      ]
    }
  },
  {
    id: 'velvet-theatre',
    title: 'The Miniature Velvet Theatre',
    start: 'alley',
    pages: {
      alley: [
        'Tucked neatly between the clockmaker\'s window and the bookshop door stands a tiny mahogany doorway painted with golden stars and a curved red velvet curtain! Above the miniature ticket-booth glows a warm sign: THE THIMBLE THEATRE — TONIGHT\'S PLAY: THE BRAVE LITTLE ACORN. ONE STAGEHAND NEEDED!',
        [['Step gently through the starry red velvet curtain', 'foyer'], ['Peek around the painted side-panel into the miniature Props Cupboard', 'props']]
      ],
      foyer: [
        'Inside, rows of tiny plush crimson seats are already filling with polite woodland mice, two visiting hedgehogs in bow ties, and a sleepy dormouse holding a walnut-shell opera glass! Backstage waits Director Pip—a lively red squirrel holding a rolled script. "Curtain goes up in five minutes!" squeaks Pip. "Our painted cardboard Moon is stuck behind the velvet wings, OR our Thunder-Sheet needs a steady musician!"',
        [['Climb the tidy wooden catwalk to hoist the glowing cardboard Moon cleanly into place', 'moonHoist'], ['Take charge of the shimmering brass Thunder-Sheet and Rain-Stick in the orchestra corner', 'soundDesk']]
      ],
      props: [
        'On tiny cedar shelves gleam painted paper crowns, felt dragon-wings, a miniature silver sword made from a cocktail umbrella, and a tiny stitched blue cloak that has accidentally lost its golden star-button! Beside it sits a neat silver thimble holding spare shiny buttons.',
        [['Clip a bright golden star-button neatly onto the Brave Acorn\'s blue cloak', 'mendCloak'], ['Slip quietly round the velvet curtain to report to Director Pip backstage', 'foyer']]
      ],
      moonHoist: [
        'Up on the snug wooden catwalk, you spot the silver pulley-cord hooked lightly on a brass curtain-hook. One smooth gentle lift frees the glittering crescent Moon right above the painted paper forest!',
        [['Lower the glowing Moon smoothly right on cue for Scene One', 'perfectCue'], ['Scatter a gentle handful of shimmering paper snowflakes down onto the stage too', 'snowScene']]
      ],
      soundDesk: [
        'Beside the velvet wings rest a smooth copper Thunder-Sheet, a bamboo Rain-Stick, and a tiny silver triangle! Director Pip raises his tiny baton from the prompter\'s box as the brave little mouse-actor steps boldly onto the glowing stage.',
        [['Tilt the bamboo Rain-Stick slowly to create a calm, magical woodland shower', 'rainMusic'], ['Tap the sparkling silver triangle cleanly whenever the Brave Acorn makes a wish', 'wishChime']]
      ],
      mendCloak: [
        'Snap! The golden star-button gleams proudly at the collar of the tiny blue cloak! Just as you finish, the mouse star peeks round the cupboard door, gasps with relief, and whisks you into the royal box seat right beside the dormouse! You watch the entire magical play from the finest seat in the house, and receive a miniature crimson Playbill autographed by the whole cast.',
        []
      ],
      perfectCue: [
        'Right as the brave little acorn-knight gazes upward and sighs, your gleaming silver Moon glides smoothly into the velvet sky! The entire audience of mice and hedgehogs bursts into delighted tiny applause. After the curtain call, Director Pip bows deeply and names you Chief Stage-Magician of the Thimble Theatre for life!',
        []
      ],
      snowScene: [
        'A swirling shimmer of tiny silver paper stars drifts gently down across the painted pines! The delighted actors improvise a joyful snowy dance right on stage, and the whole theatre cheers for three whole minutes! Stepping back out onto your own street, you find a shiny brass theatre ticket marked ADMIT ONE — ANY EVENING tucked safely in your pocket.',
        []
      ],
      rainMusic: [
        'Shhhhh-tinkle-shhh! Your smooth bamboo rain-sound is so realistic and soothing that even the painted stage-flowers seem to lift their heads! At the final bow, the whole tiny cast waves straight toward the sound corner, and Director Pip gifts you a tiny bamboo pocket-shaker that always sounds like a friendly summer shower.',
        []
      ],
      wishChime: [
        'Ting! Every single time the Brave Acorn whispers a hope on stage, your pure silver triangle rings cleanly across the velvet auditorium like real fairy-dust! The play ends in thunderous little paw-claps, and you stroll happily home humming the Thimble Theatre\'s cheerful closing tune.',
        []
      ]
    }
  },
  {
    id: 'maple-tree-express',
    title: 'The Maple-Tree Funicular',
    start: 'roots',
    pages: {
      roots: [
        'At the mossy foot of the tallest red maple tree in Autumn Woods stands a tiny painted green wooden railway carriage resting on two neat wooden rails that climb straight up the rugged trunk into the flaming scarlet canopy! A brass ticket-slot reads: MAPLE-TREE FUNICULAR — ALL ABOARD FOR CANOPY STATION!',
        [['Step aboard the shiny green carriage and pull the brass departure bell', 'rideUp'], ['Inspect the humming copper pulley-wheel nestled between the giant roots first', 'pulley']]
      ],
      pulley: [
        'Down between two mossy roots turns a neat wooden counterweight pulley powered by a basket of shiny ripe acorns! Beside it stands Mechanic Hazel—a clever chipmunk wearing striped dungarees. "Aha!" smiles Hazel. "Our autumn counterweight basket is two acorns shy for the smooth express climb to Treetop Bakery!"',
        [['Gather two plump glossy acorns from the sunny moss to balance the basket', 'balanceCar'], ['Wave cheerfully to Hazel and climb straight aboard the green carriage', 'rideUp']]
      ],
      rideUp: [
        'Ding-ding! With a gentle wooden hum, the Maple-Tree Funicular glides smoothly up the curving trunk! Outside your round brass window, golden maple leaves drift past like glowing butterflies, and halfway up sits a cosy switch-platform leading either to the Squirrel Observatory or the Golden Syrup Café!',
        [['Switch left toward the high breezy Squirrel Observatory', 'observatory'], ['Continue straight up to the warm Golden Syrup Café', 'syrupCafe']]
      ],
      balanceCar: [
        'Clunk-clunk! The two glossy acorns settle snugly into the counterweight basket, and the copper pulley begins spinning smoother than a warm breeze! Hazel hops happily aboard beside you as VIP tour guide, pointing out secret woodpecker doors and mossy bird-balconies all the way up to the scarlet branches.',
        [['Visit the high treetop Canopy Bridge with Hazel', 'canopyBridge'], ['Stop off at the Golden Syrup Café for warm maple waffles', 'syrupCafe']]
      ],
      observatory: [
        'At the topmost sunlit bough sits a round cedar lookout platform ringed with shiny brass spyglasses! Through the biggest brass lens you can see the whole autumn valley stretching out like a patchwork quilt of russet, gold, and emerald—plus a lost red kite caught lightly on the distant apple tree! You call down the cheerful speaking-tube so the orchard squirrels gently nudge it free for a grateful child below, earning you an official Golden Acorn Lookout badge.',
        []
      ],
      syrupCafe: [
        'Nestled cleanly inside a cosy fork of scarlet branches sits the warmest treetop café in the world! Cheerful dormice flip tiny lacy maple-leaf waffles drizzled with gleaming amber syrup while robin musicians whistle from the rafters. After two delicious warm waffles and a steaming mug of spiced apple cider, the green funicular glides you smoothly right back down to the mossy forest floor in time for supper.',
        []
      ],
      canopyBridge: [
        'Walking hand-in-paw with Mechanic Hazel across a swaying rope-and-cedar footbridge strung high between three giant red maples feels just like strolling across a golden cloud! Autumn wind lifts a shower of scarlet leaves spinning softly around your boots, and Hazel gifts you one perfectly pressed crimson maple leaf sealed in clear amber wax to keep on your desk forever.',
        []
      ]
    }
  },
  {
    id: 'shell-island',
    title: 'The Island of Musical Shells',
    start: 'causeway',
    pages: {
      causeway: [
        'At the very lowest spring tide of the year, a sparkling wet sandbar appears across Turquoise Bay leading out to a tiny green islet you have never been able to walk to before! As sea breeze sweeps across its white shingle beach, hundreds of curled spiral shells sing a gentle shimmering chord across the water.',
        [['Stroll smoothly across the sparkling sandbar onto the singing beach', 'beach'], ['Pause halfway along the sandbar to greet a friendly seal sunning on a flat boulder', 'seal']]
      ],
      seal: [
        'The sleek grey seal blinks lazily with warm dark eyes and nudges a smooth pale pink conch shell politely toward your boots! "Brr-woof!" it seems to say cheerfully—and when you hold the conch near your ear, instead of ordinary sea-roar, you hear a neat three-note tune telling you where the Great Shell-Organ sits!',
        [['Carry the singing pink conch carefully onto the island beach', 'beach']]
      ],
      beach: [
        'Every step across the clean white shingle chimes softly like tiny crystal wind-bells! Ahead, the island divides neatly: to the left rises a natural sea-cave lined with glowing mother-of-pearl flutes, while to the right stretches a sunny crescent cove where sea-breeze blows through arches of giant spiral shells!',
        [['Step inside the cool shimmering Mother-of-Pearl Sea-Cave', 'cave'], ['Walk out to the sunny Crescent Shell-Organ Cove', 'organCove']]
      ],
      cave: [
        'Inside the airy sunlit sea-cave, turquoise ripples reflect dancing ribbons of light across smooth white walls! Arranged neatly along a dry limestone shelf sit seven gleaming spiral shells tuned from low cello-hum to high flute-trill—only the middle turquoise shell has tilted slightly sideways in the sand.',
        [['Straighten the middle turquoise shell gently so the sea breeze flows cleanly through', 'tuneCave'], ['Sit quietly on the dry mossy ledge and tap out a gentle rhythm on smooth driftwood', 'driftDrum']]
      ],
      organCove: [
        'In the sunny crescent cove, twelve towering spiral arches of ancient pale stone and pearly shells hum softly as the ocean breeze drifts through them! Perched atop the tallest arch sits a cheerful sandpiper conducting the whole breezy symphony with tiny hops.',
        [['Add your own whistled melody right alongside the singing shell-arches', 'whistleSong'], ['Build a neat miniature sand-amphitheatre so tiny passing shore-crabs can enjoy the concert', 'crabConcert']]
      ],
      tuneCave: [
        'The moment you set the turquoise shell upright in its sandy cradle, a warm, breathtaking seven-note ocean chord rings softly out across the entire bay! Three sleek seals pop their whiskered heads above the sparkling waves to applaud with joyful flipper-splashes. Before the friendly tide rolls gently back in, you stroll safely across the sandbar carrying one tiny smooth pearly button-shell that hums softly whenever you hold it to your ear.',
        []
      ],
      driftDrum: [
        'Tap-tock-shimmer! Your gentle driftwood beat weaves seamlessly into the singing sea-cave\'s pearly notes, turning the whole cavern into a soothing coastal lullaby! Even the silver tide seems to pause ten extra polite minutes so you can finish your encore and stroll dry-footed safely back to the mainland beach.',
        []
      ],
      whistleSong: [
        'As your bright clear whistle curls through the sunny shell-arches, the sea breeze answers back in sparkling harmony—lifting tiny rainbows out of the dancing sea-spray! The cheerful sandpiper bows cleanly twice, and all the way walking home along the coastal path, every wave seems to remember your tune.',
        []
      ],
      crabConcert: [
        'Within three delighted minutes, six neat little shore-crabs and two speckled hermit crabs scuttle calmly into your tidy sandy seats to listen to the breezy shell-symphony! Watching them wave tiny claws in rhythm as sunlight sparkles on the bay is the happiest seaside concert imaginable—and you head safely home before high tide with sand in your pockets and sea-music in your heart.',
        []
      ]
    }
  }
];
