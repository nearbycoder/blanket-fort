// 6 more choose-your-own-adventure stories for Blanket Fort's Story Nook (part 4).
export const MORE_PATHS_4 = [
  {
    id: 'candle-observatory',
    title: 'The Candlelight Observatory',
    start: 'hill',
    pages: {
      hill: [
        'At the very top of Lantern Hill stands a tiny round copper-domed observatory you have never noticed before. Warm beeswax candlelight glows softly from its curved doorway, and a brass sign on the steps reads: NIGHT WATCHERS WANTED — BRING CURIOSITY.',
        [['Step inside the warm domed room', 'dome'], ['Climb the narrow iron walkway around the outside balcony', 'balcony']]
      ],
      dome: [
        'Inside, dozens of tiny floating beeswax candles orbit lazily beneath a painted ceiling of silver constellations. Beside a gleaming brass telescope sits an elderly badger in a velvet waistcoat, polishing a glass star-lens. "Ah, splendid!" he says kindly. "A shy new star has wandered off its chart. Shall we look through the big lens, or check the dusty Star-Atlas first?"',
        [['Peer through the gleaming brass telescope', 'lens'], ['Open the heavy leather Star-Atlas on the oak desk', 'atlas']]
      ],
      balcony: [
        'Out on the breezy iron balcony, the whole valley sleeps beneath a quilt of silver mist. Perched neatly on the railing is a small barn owl holding a brass spyglass in one claw! "Psst," whispers the owl politely. "The missing comet-spark is hiding in the weathervane—or maybe over in the willow pond!"',
        [['Climb gently up to inspect the spinning copper weathervane', 'vane'], ['Go back inside and share the owl\'s clue with the badger', 'dome']]
      ],
      lens: [
        'When you look through the warm eyepiece, the night sky leaps close—and right beside the Big Dipper sits a tiny golden star blinking shyly because its tail-ribbon got tangled in a drifting wisp of cloud! A brass crank beside the telescope lets you send up a gentle beam of candle-warmth.',
        [['Turn the brass crank to send up a warm untangling breeze', 'untangle'], ['Wave a glowing candle-mirror signal to cheer the star on', 'signal']]
      ],
      atlas: [
        'The heavy leather pages turn all by themselves to a sparkling page marked NEW NEIGHBOURS. Right in the margin is a blank golden circle waiting for a name—and a silver fountain pen floating cheerfully beside the inkwell!',
        [['Draw a neat map of the sleepy valley below to guide the star home', 'mapGuide'], ['Give the shy star a cosy name right in the atlas margin', 'nameStar']]
      ],
      vane: [
        'On the tip of the spinning copper arrow sits a bright little spark no bigger than a marble, humming softly like a kettle! It hops politely into your woollen mitten, tickling your palm with gentle warmth.',
        [['Carry the glowing spark down to the badger\'s telescope launch-cradle', 'launchSpark'], ['Hold it high beside the barn owl and let it leap back into the sky', 'owlLeap']]
      ],
      untangle: [
        'You turn the smooth brass handle three gentle turns. A ribbon of golden warmth rises cleanly through the open dome, melting the tangled cloud-wisp in a puff of sparkling mist! The freed star dances three joyful loops across the sky and drops a tiny brass star-badge straight into your palm. Walking home down Lantern Hill, every constellation seems to wink right at you.',
        []
      ],
      signal: [
        'You tilt the polished candle-mirror back and forth—blink, blink, hello! High above, the shy little star laughs in a chime of silver light, shakes itself free all on its own, and takes its proud place beside the Crescent Moon. The badger pours two mugs of warm spiced apple juice to celebrate, and names you Honorary Junior Astronomer of Lantern Hill.',
        []
      ],
      mapGuide: [
        'As you sketch the winding river, the red roofs, and your own bedroom skylight in silver ink, the drawing lifts softly off the page like glowing mist and drifts up through the copper dome! Minutes later, a bright new star settles peacefully right above your house—your very own night-light shining calmly in the sky whenever you look out before bed.',
        []
      ],
      nameStar: [
        'In tidy golden letters you write a warm, friendly name inside the blank circle. Instantly a bright bell chimes overhead, and the copper dome swings wide to reveal a brand-new golden pinpoint glowing proudly above the elm trees! The badger stamps your pocket notebook with a waxing moon, and you walk home feeling as light as stardust.',
        []
      ],
      launchSpark: [
        'The delighted badger sets the humming spark gently onto the brass cradle beside the lens. With a soft musical "ping!" it glides smoothly upward on a beam of candlelight, soaring clean past the clouds to join its twinkling family! The badger gifts you a tiny beeswax pocket-candle that always smells faintly of honey and clear winter skies.',
        []
      ],
      owlLeap: [
        'You raise your mitten high above the balcony rail while the barn owl gives a proud encouraging hoot. With a joyful crackle, the tiny star leaps upward in a graceful silver arc, leaving a shimmering ribbon across the sky before settling brightly over Clover Ridge! The owl salutes you with one feathered wingtip, and you stroll safely home beneath your bright new friend.',
        []
      ]
    }
  },
  {
    id: 'origami-harbour',
    title: 'The Harbour of Paper Ships',
    start: 'puddle',
    pages: {
      puddle: [
        'After a warm summer shower, the wide rainwater puddle at the end of the lane reflects the sunset like liquid gold. As you crouch to float a folded white paper boat, the puddle suddenly widens into a bustling miniature harbour lined with glowing paper lighthouses and tiny folded sails!',
        [['Step aboard the friendly red-striped origami ferry waiting at the wooden pier', 'ferry'], ['Walk along the folded-paper boardwalk towards the Boatwright\'s Shed', 'shed']]
      ],
      ferry: [
        'The ferry captain—a cheerful folded-paper frog wearing a tiny blue sailor cap—salutes crisply with one creased foot. "Welcome aboard the SS Crisp-Crease!" he croaks proudly. "The Great Paper-Crane Lantern Parade starts in ten minutes, only the harbour wind has fallen fast asleep behind Cushion Island!"',
        [['Steer straight for Cushion Island to wake the sleepy breeze gently', 'island'], ['Ask the passengers to help fold giant fluttering paper fans together', 'fans']]
      ],
      shed: [
        'Inside the snug Boatwright\'s Shed, shelves of coloured tissue, gold foil, and crisp cream card stretch to the rafters. A kind fox wearing spectacles made of bent paperclips looks up from a blueprint. "Just in time!" she smiles. "My grand starlight schooner needs either a gleaming gold-foil sail or a clever paper rudder before the evening parade!"',
        [['Help fold a shimmering gold-foil mainsail', 'goldSail'], ['Carefully crease a sturdy striped rudder for sharp steering', 'rudder']]
      ],
      island: [
        'At the grassy shore of Cushion Island, you find the Evening Breeze curled up inside a huge folded newspaper hammock, softly snoring little puffs of clover-scented air. Beside the hammock sits a tiny brass wind-chime and a paper pinwheel.',
        [['Tap the tiny brass wind-chime to wake the breeze with music', 'chimeWake'], ['Hold up the bright paper pinwheel and blow one gentle puff', 'pinwheelWake']]
      ],
      fans: [
        'Every origami sailor on deck—ducks, foxes, and folded paper cats—folds a pleated rainbow fan with you! On the count of three, you all wave together in steady, swooshing rhythm, sending a sparkling ripple rolling smoothly across the golden harbour!',
        [['Lead the grand fleet out under the paper-lantern bridge', 'paradeLead'], ['Sail quietly towards the moonlit lily-pad cove for a picnic', 'covePicnic']]
      ],
      goldSail: [
        'With crisp neat folds, you shape a gleaming golden sail that catches every lantern gleam in the harbour! When the schooner glides down the slipway into the glowing water, every folded seagull cheers. As the evening parade sails past your lane again, you step gently back onto dry pavement—holding one tiny, uncreased gold-foil boat gleaming in your palm.',
        []
      ],
      rudder: [
        'Your sharp, tidy rudder turns the schooner into the nimble dancer of the whole fleet! Together with the spectacle-wearing fox, you glide in graceful figure-eights around every floating paper lantern without smudging a single drop of ink. When the puddle slowly shrinks back to ordinary size at dusk, you find a neat paperclip bookmark clipped to your sleeve.',
        []
      ],
      chimeWake: [
        'Ting-a-ling! The Evening Breeze stretches happily, yawns a fresh smell of summer roses, and puffs a smooth, steady tailwind straight across the harbour! Hundreds of white, blue, and crimson paper ships billow forward in a breathtaking river of light. The frog captain awards you a folded silver paper star before delivering you cleanly home to your garden gate.',
        []
      ],
      pinwheelWake: [
        'Whirrrrr! The spinning pinwheel tickles the Evening Breeze\'s nose until it giggles—sending a joyful spiral of twinkling ripples racing across the entire bay! Every paper lantern lifts gently like glowing fireflies, and as the music fades into twilight, you find yourself back beside the lane puddle with dry shoes and a cheerful paper pinwheel tucked in your pocket.',
        []
      ],
      paradeLead: [
        'Waving your pleated rainbow fans in perfect time, you guide the whole shining origami fleet beneath the arched bridge of glowing paper cranes! Every frog, fox, and sailor salutes as warm applause ripples like rain across the water. When bedtime calls, a neat folded paper ferry glides you smoothly right back to your own doorstep.',
        []
      ],
      covePicnic: [
        'In the sheltered lily-pad cove, the paper crew unwraps tiny sugar biscuits and pours cool lemonade into folded paper cups that miraculously never leak a drop! You listen to origami crickets play gentle tunes until the stars come out—and return safely home carrying a folded paper crane that always sits proudly on your bookshelf.',
        []
      ]
    }
  },
  {
    id: 'clockwork-carousel',
    title: 'The Midnight Carousel',
    start: 'square',
    pages: {
      square: [
        'When the town square clock softly strikes twelve, the empty stone pavilion in the park blooms with warm amber fairy lights! Turning slowly beneath a striped velvet canopy is a gleaming wooden carousel—not with ordinary horses, but carved painted griffins, leaping dolphins, a sleepy woollen dragon, and a brass-winged owl!',
        [['Step onto the polished wooden platform and choose the brass-winged owl', 'owlSeat'], ['Walk over to the smiling carousel keeper winding a giant golden key', 'keeper']]
      ],
      keeper: [
        'The keeper—a gentle hedgehog in a plum-coloured tailcoat—tips his top hat politely. "Welcome, midnight rider!" he beams. "Tonight our carousel music-organ is missing one cheerful chime, so our painted friends can only glide in small circles instead of flying through the starry stories! Would you like to help tune the organ pipes, or ride the sleepy woollen dragon?"',
        [['Help polish and tune the gleaming brass organ pipes', 'organ'], ['Climb comfortably onto the painted woollen dragon', 'dragonSeat']]
      ],
      owlSeat: [
        'The moment you settle onto the owl\'s smooth cedar saddle, its hinged brass wings unfold with a gentle click-whirr! The platform hums softly, and the painted owl turns one glassy amber eye towards you. "Where shall we glide first—up to the Cloud-Meadows or round the Star-Harbour?"',
        [['Glide smoothly upward towards the misty Cloud-Meadows', 'clouds'], ['Swoop gently around the glittering Star-Harbour', 'harbour']]
      ],
      dragonSeat: [
        'The carved green dragon smells faintly of cedarwood and warm cinnamon! It gives a polite wooden stretch, puffing a tiny harmless ring of golden sparkles from its painted nostrils. "Hold steady," it rumbles warmly. "I know a shortcut right through the Lantern Woods!"',
        [['Soar smoothly above the glowing Lantern Woods', 'woods'], ['Ask the dragon to fly slowly around the sleeping town rooftops', 'rooftops']]
      ],
      organ: [
        'Inside the painted crimson music-box at the centre of the carousel, seven gleaming brass pipes wait beside a small velvet tuning hammer. One tall silver pipe has a tiny autumn leaf tucked neatly inside its whistle-slot!',
        [['Lift out the little oak leaf gently and tap the pipe to test its note', 'cleanPipe'], ['Weave the oak leaf into the music roll to invent a brand-new autumn melody', 'autumnTune']]
      ],
      clouds: [
        'Your brass-winged owl rises gracefully off its brass pole and glides right up into soft silver clouds shaped like pillows and teacups! Painted dolphins leap alongside you through shimmering mist until a soft chime rings "last lap!" You touch smoothly back down on the park lawn with a gleaming brass feather-charm pinned safely to your coat.',
        []
      ],
      harbour: [
        'High above the quiet park, the starry sky opens into a calm harbour of twinkling constellation ships! Your wooden owl dips its wings politely to passing crescent-moon boats, and when the merry music winds gently down, you step back onto the dewy grass feeling brave, calm, and ready for the sweetest sleep.',
        []
      ],
      woods: [
        'Your cinnamon-scented dragon glides smoothly between tall silver pines hung with glowing acorn lanterns, where woodland mice wave tiny handkerchiefs from the branches! Before the clock strikes quarter past, you glide gently home right to your garden gate, with one tiny wooden dragon-scale sparkle tucked in your pocket.',
        []
      ],
      rooftops: [
        'From the dragon\'s cosy saddle you see the entire sleeping town laid out like a toy village—warm chimneys, silver gardens, and the moon reflecting in every greenhouse roof! Your dragon sets you softly down beside your porch steps with a gentle bow, promising to save your favourite seat for next midsummer.',
        []
      ],
      cleanPipe: [
        'Out slips the crisp oak leaf, and—BOOOONG-TRILL!—the richest, happiest waltz in the world pours out across the square! Every painted griffin, dolphin, owl, and dragon rises joyfully into the starry air in a spinning ribbon of warm gold light. The hedgehog keeper bows deeply and gifts you a tiny golden carousel ticket marked GOOD FOREVER.',
        []
      ],
      autumnTune: [
        'As the oak leaf glides through the music-organ, a brand-new gentle lullaby of rustling leaves and warm fireplaces fills the night! All the carved creatures glide slower and smoother than ever before, swaying like boats on calm water. When the final sweet note fades, you find yourself safely tucked in bed with the gentle melody still humming softly in your mind.',
        []
      ]
    }
  },
  {
    id: 'moonbeam-bakery',
    title: 'The Moonbeam Bakery',
    start: 'alley',
    pages: {
      alley: [
        'Just past the sweetshop on Cobble Street, where there is usually only a mossy brick wall, tonight stands a snug cream-painted bakery with round porthole windows! Golden flour-dust glimmers in the lamplight, and a neat chalkboard outside reads: MOONBEAM BAKERY — HELPERS PAID IN WARM CROISSANTS.',
        [['Push open the jingling brass door and step inside', 'counter'], ['Peek through the glowing round kitchen window round the side', 'ovenWindow']]
      ],
      counter: [
        'The scent of vanilla, toasted almonds, and warm butter wraps around you immediately! Behind the marble counter stands Madame Crumb—a cheerful tabby cat wearing a tall pleated chef\'s hat. "Oh, marvellous!" she purrs. "The Dawn Delivery Balloon leaves in twenty minutes, and I still need either the Star-Twist Dough braided or the Honey-Glaze stirred!"',
        [['Tie on a tiny linen apron and help braid the glowing Star-Twist Dough', 'braid'], ['Take the big copper whisk and stir the shimmering Honey-Glaze', 'glaze']]
      ],
      ovenWindow: [
        'Through the round glass you spy three nimble fieldmice in neat white neckerchiefs sliding crescent rolls into a curved stone oven shaped like a smiling half-moon! One little mouse spots you and holds up a slate reading: WE NEED ONE GOOD STORY TO MAKE THE DOUGH RISE!',
        [['Tap gently and tell your funniest quick story through the cracked window', 'funnyStory'], ['Walk round to the front door and offer to help inside the bakery', 'counter']]
      ],
      braid: [
        'The dough feels warm, springy, and soft as a summer cloud! Under Madame Crumb\'s gentle coaching, you weave three gleaming strands into a perfect golden star-loaf. Now it only needs a final sprinkle before baking.',
        [['Dust it with sparkling crystal cinnamon sugar', 'cinnamonStar'], ['Brush it with silver moon-milk so the crust glows softly', 'moonStar']]
      ],
      glaze: [
        'In the deep copper bowl swirls golden meadow honey mixed with a drop of real evening dew. As you whisk steadily, tiny warm bubbles pop with little musical chimes! Madame Crumb offers you a wooden tasting spoon.',
        [['Add one pinch of crushed lemon zest for sunny brightness', 'lemonGlaze'], ['Add a tiny sprig of sleepy lavender for bedtime calm', 'lavenderGlaze']]
      ],
      funnyStory: [
        'You tell the three baker mice your very best silly story about a duck who tried to wear boots. They giggle so happily that the oven rumbles with cheerful warmth, and every single crescent roll puffs up twice as golden and fluffy! A tiny wicker basket lowers from the sill carrying two warm sugar-dusted rolls just for you on your walk home.',
        []
      ],
      cinnamonStar: [
        'When your cinnamon-dusted star-loaf emerges from the half-moon oven, the whole street fills with the cosiest aroma imaginable! Madame Crumb packs it proudly into the Dawn Delivery Balloon and hands you a warm paper bag holding a miniature star-bun of your own. Every crumb tastes like a bright, happy morning.',
        []
      ],
      moonStar: [
        'Brushed with silver moon-milk, your braided loaf glows like a tiny warm lantern! As the Dawn Delivery Balloon lifts gracefully over the rooftops, its gentle sheen guides early birds cleanly through the morning mist. Madame Crumb pins a gleaming brass rolling-pin badge to your jumper and waves you happily home.',
        []
      ],
      lemonGlaze: [
        'One pinch of sunny lemon zest turns the honey-glaze into liquid sunshine! Brushed over forty warm croissants, it makes every single pastry sparkle like morning dew. Madame Crumb lets you ride the bakery\'s smooth brass dumbwaiter right back to your street corner with a warm, sticky-sweet croissant wrapped in blue gingham.',
        []
      ],
      lavenderGlaze: [
        'The tiny sprig of lavender turns the golden glaze so soothing and fragrant that even the ticking kitchen clock slows down to a gentle lullaby! After glazing a whole tray of crescent moons, Madame Crumb pours you a tiny cup of warm steamed milk, and you drift home to bed feeling calmer than a sleeping kitten.',
        []
      ]
    }
  },
  {
    id: 'whisper-library',
    title: 'The Library Under the Pond',
    start: 'bank',
    pages: {
      bank: [
        'Sitting beside the quiet lily pond in the botanical garden, you drop a smooth flat stone—plop! Instead of sinking out of sight, the ripples part gently to reveal a dry spiral staircase of gleaming green glass leading straight down beneath the water lilies!',
        [['Walk carefully down the dry spiral glass stairs', 'atrium'], ['Wait a moment and listen to the gentle bubbling voices rising from below', 'listen']]
      ],
      listen: [
        'Up through the calm glass stairwell floats a chorus of polite murmurs—pages turning softly like darting minnows, and a cheerful voice asking, "Has anyone seen Volume Four of the Frog Songbook?" A friendly blue dragonfly hovers by your shoulder and dips twice towards the stairs as an invitation.',
        [['Follow the bright blue dragonfly down the spiral staircase', 'atrium']]
      ],
      atrium: [
        'Beneath the pond lies a breathtaking circular library whose dome is the shimmering underside of the lily pond itself! Sunbeams dance like golden ribbons across curved shelves of waterproof pearl-bound books. At the round cedar desk sits an otter in brass spectacles. "Welcome, reader!" she smiles. "Our quiet reading-bubble needs either the lost Frog Songbook found or the River-Map mended!"',
        [['Search the swaying Kelp-Fiction shelves for Volume Four of the Frog Songbook', 'shelves'], ['Sit at the warm mending table to help repair the torn River-Map', 'mapTable']]
      ],
      shelves: [
        'Between tall emerald shelves, small glass-bubble lanterns float politely beside your elbow to light the spines. On a high shelf labelled AMPHIBIAN OPERAS, you spot a shiny green spine wedged neatly behind a friendly sleeping tortoise-bookend—while beside your foot lies a tiny rolled-up scroll glowing pale turquoise!',
        [['Reach gently for the shiny green Frog Songbook on the upper shelf', 'songbook'], ['Unroll the glowing turquoise scroll resting on the mossy rug', 'scroll']]
      ],
      mapTable: [
        'Across the cedar table stretches a magnificent shimmering chart showing every stream, brook, and secret pebble-cove in the county—only a stray drip of rainwater has smudged the name of the Hidden Waterfall! Beside you sit a pot of silver fish-scale ink and a soft willow-twig brush.',
        [['Paint the waterfall\'s curving ripples back cleanly with silver ink', 'paintMap'], ['Ask the otter librarian to read the old watery rhyme that names the falls', 'rhymeMap']]
      ],
      songbook: [
        'You lift Volume Four cleanly off the shelf without waking the snoozing tortoise-bookend! Back at the round desk, the delighted otter opens it to Page Twelve, and instantly a gentle rippling chorus of frogs fills the whole glass dome with warm, joyful music. She stamps a bright blue water-lily on your library card and escorts you safely back up into the sunny park.',
        []
      ],
      scroll: [
        'Unrolling the turquoise scroll reveals an ancient illustrated guide to Cloud-Watching written by a very poetic carp! The otter librarian claps her paws in amazement—it had been misfiled for eighty years! She lets you keep a neat miniature copy rolled in reed-ribbon, and every time you look up at clouds afterwards, you spot shapes nobody else notices.',
        []
      ],
      paintMap: [
        'Your steady brushstrokes bring the silver waterfall shimmering right back to life—and real tiny droplets of misty rainbow rise cheerfully off the parchment! To thank you, the otter stamps your hand with a golden stepping-stone, and as you climb back up the glass spiral, the lily pond sparkles brighter than ever before.',
        []
      ],
      rhymeMap: [
        'As the otter recites the gentle old rhyme—"Where silver willow meets mossy stone, the Singing Falls make music alone"—the missing letters bloom back onto the chart in glowing emerald ink all by themselves! You share a plate of crunchy watercress biscuits beneath the sunlit glass dome before strolling peacefully home for supper.',
        []
      ]
    }
  },
  {
    id: 'brass-submarine',
    title: 'The Brass Bathysphere',
    start: 'quay',
    pages: {
      quay: [
        'Moored beside the sleepy wooden jetty at low tide bobs a gleaming round brass diving bell no bigger than a garden shed, fitted with thick round portholes and a friendly red periscope! Painted cleanly across its side is the name: HMS BUBBLE-SCOUT.',
        [['Climb down the tidy brass hatch and inspect the cosy round cabin', 'cabin'], ['Peer through the cheerful red periscope first', 'periscope']]
      ],
      periscope: [
        'Through the periscope\'s crystal lens you can see clear down through the turquoise bay! Right below the kelp fronds, a polite green sea-turtle is holding up a chalkboard painted with white shells that reads: LOST CORAL CROWN — REWARD: UNDERSEA TEA!',
        [['Hop down the brass hatch to help the sea-turtle look for the crown', 'cabin']]
      ],
      cabin: [
        'Inside, velvet cushions line the curved brass walls, and three shiny levers gleam neatly beneath the main porthole: DIVE SLOWLY, SWITCH ON GLOW-BEAM, and RING BUBBLE-BELL. As you close the round brass hatch gently, HMS Bubble-Scout sinks smoothly beneath the sparkling waves like a polite teapot!',
        [['Pull the GLOW-BEAM lever to light up the waving kelp forest', 'kelp'], ['Ring the musical BUBBLE-BELL to greet the passing school of silver fish', 'fishSchool']]
      ],
      kelp: [
        'A warm golden lantern-beam slices gently through the swaying emerald fronds! Right between two giant purple sea-fans gleams something bright pink and sparkly—while a little further along sits a shy hermit crab wearing a remarkably shiny shell-hat!',
        [['Steer gently towards the sparkling pink glimmer between the sea-fans', 'seaFans'], ['Wave politely through the porthole at the shy hermit crab', 'hermitCrab']]
      ],
      fishSchool: [
        'Bloop-ting! A stream of musical silver bubbles rises from the brass hull, and instantly forty sparkling blue-and-gold fish swirl happily around your portholes! They form a neat living arrow pointing down towards a sunlit sandy ridge where an old wooden treasure chest rests slightly ajar.',
        [['Follow the sparkling fish arrow to the half-open sandy chest', 'chest'], ['Ask the fish to lead you to the friendly sea-turtle\'s coral garden', 'garden']]
      ],
      seaFans: [
        'Using the Bubble-Scout\'s gentle padded grabber-arm, you lift the lost pink coral crown cleanly from the swaying sea-fans without disturbing a single sleeping seahorse! The delighted green sea-turtle bows graciously, invites you to admire her glowing pearl-lantern garden, and escorts your gleaming brass craft safely back up to the sunny jetty.',
        []
      ],
      hermitCrab: [
        'The shy hermit crab waves one rosy claw and scutters proudly closer—its shiny hat isn\'t the crown at all, it\'s a lost silver thimble that leads straight to the real coral crown tucked safely beside a giant pink clam! Everyone shares a cheerful dance of rising bubbles before HMS Bubble-Scout floats softly home to the wooden pier.',
        []
      ],
      chest: [
        'Inside the sandy chest sits the missing pink coral crown—resting right atop a neat stack of polished sea-glass marbles! The sea-turtle thanks you warmly, gifts you one smooth cobalt-blue marble that shines like deep ocean water, and waves both flippers as your round brass craft rises smoothly back into the warm afternoon sunshine.',
        []
      ],
      garden: [
        'In the sunlit coral garden, you discover the sea-turtle had merely set her coral crown down to let a tiny newborn clownfish take a safe afternoon nap inside its golden rim! Rather than waking the little fish, you all celebrate with quiet rippling bubble-songs, and when you climb out onto the jetty again, you can still hear the gentle hush of the sea.',
        []
      ]
    }
  }
];
