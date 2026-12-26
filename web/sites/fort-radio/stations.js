// Blanket Fort Radio — 12 stations, 16 verified DJ soundboard buttons, and 24 silly kid radio-host scripts.

export const STATIONS = [
  { freq: 88.5, call: 'WRAIN', name: 'Sleepy Rain FM', dj: 'DJ Drizzle', song: 'goodnight', air: 'rain', color: '#6ec4f0', energy: 0.35, blurb: 'Soft raindrops on the blanket roof with gentle lullaby chords.' },
  { freq: 90.3, call: 'WMOON', name: 'Space Explorer Radio', dj: 'Captain Moonbeam', song: 'space', air: 'wind', color: '#9c86f5', energy: 0.55, blurb: 'Floating past Saturn in silver socks with cosmic synth beams.' },
  { freq: 92.1, call: 'WDANC', name: 'Kitchen Dance Party', dj: 'DJ Whisk', song: 'play', air: null, color: '#ff708d', energy: 0.92, blurb: 'Bouncy wooden-spoon rhythms for wiggling around the kitchen.' },
  { freq: 94.7, call: 'WFIRE', name: 'Storytime Fireplace', dj: 'Grandpa Badger', song: 'story', air: 'fire', color: '#f5a142', energy: 0.45, blurb: 'Crackling hearth embers and storybook tunes for cocoa hour.' },
  { freq: 96.5, call: 'WWOOD', name: 'Forest Birdsong', dj: 'Pip the Robin', song: 'wander', air: 'crickets', color: '#56c282', energy: 0.58, blurb: 'Sunny woodland footpaths and friendly meadow crickets.' },
  { freq: 98.9, call: 'WSUBM', name: 'Ocean Submarine', dj: 'Skipper Kelp', song: 'deep', air: 'underwater', color: '#39b3c4', energy: 0.48, blurb: 'Deep blue bubbles and sleepy whale songs below the waves.' },
  { freq: 100.5, call: 'WBITZ', name: 'Arcade Beats', dj: 'DJ Pixel', song: 'arcade', air: null, color: '#e85cb5', energy: 0.96, blurb: 'Zesty chiptune grooves straight from the cardboard arcade.' },
  { freq: 101.9, call: 'WSEWN', name: 'Craft Table Cosy', dj: 'Auntie Stitch', song: 'make', air: 'clock', color: '#e6b843', energy: 0.62, blurb: 'Gentle clock ticks and happy tunes for gluing, drawing and sewing.' },
  { freq: 103.3, call: 'WDINO', name: 'Dino Valley FM', dj: 'Professor Rex', song: 'dino', air: 'wind', color: '#7cc242', energy: 0.78, blurb: 'Big friendly stomping beats from the prehistoric fern canyon.' },
  { freq: 104.7, call: 'WZOOM', name: 'Pillow Fort Racing', dj: 'Turbo Sock', song: 'race', air: null, color: '#f26241', energy: 0.98, blurb: 'Fast lap music for zooming toy cars around the living-room rug!' },
  { freq: 106.1, call: 'WWAVE', name: 'Sea Breeze & Puzzles', dj: 'Barnaby Gull', song: 'puzzle', air: 'waves', color: '#4da2e8', energy: 0.52, blurb: 'Peaceful ocean surf while you think through tricky riddles.' },
  { freq: 107.7, call: 'WCOZY', name: 'Bedtime Lullabies', dj: 'Sleepy Bunny', song: 'together', air: 'fire', color: '#b58cf2', energy: 0.32, blurb: 'Warm blankets, soft stories, and goodnight wishes for the whole fort.' },
];

// 16 verified DJ soundboard buttons (every `sfx` name exists in takes.js or sfx.js!)
export const SOUNDBOARD = [
  { id: 'applause', label: 'Applause', sfx: 'applause', color: '#d9534f', key: '1' },
  { id: 'duck', label: 'Duck', sfx: 'duck', color: '#e69b28', key: '2' },
  { id: 'frog', label: 'Frog', sfx: 'frog', color: '#48a85e', key: '3' },
  { id: 'giggle', label: 'Giggle', sfx: 'giggle', color: '#e86898', key: '4' },
  { id: 'bell', label: 'Bell', sfx: 'bell-bike', color: '#d98a2b', key: '5' },
  { id: 'drumroll', label: 'Drumroll', sfx: 'drum-roll', color: '#c44536', key: '6' },
  { id: 'sparkle', label: 'Sparkle', sfx: 'sparkle', color: '#8d62d9', key: '7' },
  { id: 'splash', label: 'Splash', sfx: 'splash', color: '#3b9cd4', key: '8' },
  { id: 'owl', label: 'Owl', sfx: 'owl', color: '#7a5638', key: '9' },
  { id: 'cat', label: 'Cat', sfx: 'cat', color: '#d97852', key: '' },
  { id: 'dog', label: 'Dog', sfx: 'dog', color: '#b56c3a', key: '' },
  { id: 'whale', label: 'Whale', sfx: 'whale', color: '#2b7ea8', key: '' },
  { id: 'camera', label: 'Camera', sfx: 'camera', color: '#586882', key: '' },
  { id: 'knock', label: 'Knock', sfx: 'knock', color: '#8f5830', key: '' },
  { id: 'zip', label: 'Zip', sfx: 'zip', color: '#38968a', key: '' },
  { id: 'magic', label: 'Magic', sfx: 'magic', color: '#a055c8', key: '' },
];

export const SCRIPT_CATS = ['All', 'Weather', 'Lost Socks', 'Joke Hour', 'Fort News', 'Critters', 'Bedtime'];

// 24 silly kid radio-host broadcast scripts!
export const SCRIPTS = [
  // Weather (4)
  {
    cat: 'Weather', title: 'Pillow Fluff Forecast', cue: 'sparkle', cueLabel: 'Cue Sparkle',
    text: 'Good morning, Blanket Fort! Today’s forecast calls for 100 percent chance of cosy pillows, mild blanket breezes near the sofa, and sudden showers of giggles after lunch. Keep your slippers handy!',
  },
  {
    cat: 'Weather', title: 'Indoor Rainstorm Alert', cue: 'splash', cueLabel: 'Cue Splash',
    text: 'Weather desk breaking in! A giant puddle has been spotted near the bathtub! Ducklings are advised to wear extra-bouncy floaties. Everywhere else in the living room stays sunny and snack-ready.',
  },
  {
    cat: 'Weather', title: 'High-Altitude Cushion Clouds', cue: 'bell-bike', cueLabel: 'Cue Bell',
    text: 'Looking out the blanket window, big puffy duvet clouds are rolling over Mount Couch! Expect warm sunshine near the reading lamp and light biscuit crumbs by three o’clock.',
  },
  {
    cat: 'Weather', title: 'Marshmallow Snow Report', cue: 'magic', cueLabel: 'Cue Magic',
    text: 'Hold onto your woolly hats! Scientists at Blanket Fort Radio predict a delightful flurry of imaginary marshmallows drifting right over the hot-chocolate mugs tonight!',
  },

  // Lost Socks (4)
  {
    cat: 'Lost Socks', title: 'Missing Striped Left Sock', cue: 'drum-roll', cueLabel: 'Cue Drumroll',
    text: 'Urgent Lost-Sock Bulletin! One blue-and-yellow striped left sock was last seen diving behind the washing machine on Tuesday. Its right-foot twin is feeling very lonely. Reward: one shiny high-five!',
  },
  {
    cat: 'Lost Socks', title: 'The Great Polka-Dot Sighting', cue: 'camera', cueLabel: 'Cue Camera',
    text: 'Flash update from the hallway! A fuzzy polka-dot sock has been spotted camping underneath the armchair! Witnesses say it was having a tea party with two LEGO bricks and a dust bunny.',
  },
  {
    cat: 'Lost Socks', title: 'Sock Rocket Launch', cue: 'zip', cueLabel: 'Cue Zip',
    text: 'Attention all cosy feet! Three mismatched socks have zipped themselves together to form a Super-Sock Scarf! Please check your laundry basket before they declare independence.',
  },
  {
    cat: 'Lost Socks', title: 'Slipper Traffic Jam', cue: 'bell-bike', cueLabel: 'Cue Bell',
    text: 'Commuter alert by the front door! Four boots, two sandals, and one fuzzy dinosaur slipper are tangled in a pile. Listeners are advised to hop carefully on one foot!',
  },

  // Joke Hour (4)
  {
    cat: 'Joke Hour', title: 'The Sleepy Frog Joke', cue: 'frog', cueLabel: 'Cue Frog',
    text: 'Welcome to Blanket Fort Joke Hour! Question: What happens when a frog parks its lily pad in the wrong spot?\n...Ready? It gets TOAD! Ha ha ha! Give it up for the pond crew!',
  },
  {
    cat: 'Joke Hour', title: 'The Clever Duck Riddle', cue: 'duck', cueLabel: 'Cue Duck',
    text: 'Time for a quacking good riddle! What do ducks love to eat with their cosy soup?\n...QUACKERS! Press the applause button if you saw that one coming!',
  },
  {
    cat: 'Joke Hour', title: 'The Knock-Knock Owl', cue: 'knock', cueLabel: 'Cue Knock',
    text: 'Knock, knock! (Who’s there?) Owls say! (Owls say who?) YES, THEY DO! Thank you, thank you, we’ll be broadcasting from the pillow fort all week!',
  },
  {
    cat: 'Joke Hour', title: 'The Musical Whale', cue: 'whale', cueLabel: 'Cue Whale',
    text: 'Joke desk checking in! What is a whale’s favorite sandwich at lunchtime?\n...Peanut butter and JELLYFISH! Splash that soundboard, DJ!',
  },

  // Fort News (4)
  {
    cat: 'Fort News', title: 'Grand Blanket Roof Inspection', cue: 'applause', cueLabel: 'Cue Applause',
    text: 'Breaking Fort News! Engineers have added two extra clothespins to the dining-chair tower! The Blanket Roof is now officially rated Strong Enough for Three Teddy Bears and a Story Book!',
  },
  {
    cat: 'Fort News', title: 'Snack Supply Report', cue: 'bell-bike', cueLabel: 'Cue Bell',
    text: 'Live from the Kitchen Correspondent! Apple slices and crunchy crackers have arrived safely at Base Camp. Repeat: the snack bowl is open for friendly sharing!',
  },
  {
    cat: 'Fort News', title: 'Mystery Blanket Monster', cue: 'giggle', cueLabel: 'Cue Giggle',
    text: 'Hold everything! A giant lump under the quilt just started giggling! Experts believe it is NOT a real monster, just someone hiding with a flashlight and a comic book.',
  },
  {
    cat: 'Fort News', title: 'World Record Pillow Tower', cue: 'drum-roll', cueLabel: 'Cue Drumroll',
    text: 'Sports update! Today’s Pillow Tower reached an astonishing height of FIVE cushions before wobbling softly onto the rug. The judges give it ten out of ten bounces!',
  },

  // Critters (4)
  {
    cat: 'Critters', title: 'Cat Nap Traffic Report', cue: 'cat', cueLabel: 'Cue Cat',
    text: 'Critter Traffic Alert! A very fluffy cat has decided to take a nap directly in the middle of the sunny rug square. All toy trains must detour around the tail until further notice.',
  },
  {
    cat: 'Critters', title: 'Puppy Patrol Parade', cue: 'dog', cueLabel: 'Cue Dog',
    text: 'Live from the backyard gate! One enthusiastic puppy is wagging its tail at sixty wags per minute. High chance of slobbery kisses for anyone carrying a tennis ball!',
  },
  {
    cat: 'Critters', title: 'Midnight Owl Choir', cue: 'owl', cueLabel: 'Cue Owl',
    text: 'Nature correspondent reporting from the tallest oak tree! Three baby owls are practicing their very first hoot concert. They sound a tiny bit squeaky, and they are doing a wonderful job!',
  },
  {
    cat: 'Critters', title: 'Dust Bunny Championship', cue: 'sparkle', cueLabel: 'Cue Sparkle',
    text: 'Under-the-bed update! The local dust bunnies are hosting their annual Hide-and-Peek games. Watch the corners of your screen — one might pop out to say hello!',
  },

  // Bedtime (4)
  {
    cat: 'Bedtime', title: 'Pajama Countdown', cue: 'zip', cueLabel: 'Cue Zip',
    text: 'This is Blanket Fort Radio reminding all junior astronauts: it is time to zip into cosy pajamas, brush every single tooth until it sparkles, and prepare for launch to Dreamland!',
  },
  {
    cat: 'Bedtime', title: 'Stuffed Animal Roll Call', cue: 'applause', cueLabel: 'Cue Applause',
    text: 'Attention bedtime crew! Please make sure every teddy bear, plush bunny, and sleepy dinosaur has a corner of the blanket tonight. Nobody gets left out on the cold floor!',
  },
  {
    cat: 'Bedtime', title: 'Goodnight Starlight Sign-Off', cue: 'magic', cueLabel: 'Cue Magic',
    text: 'As the night lamp glows warm and golden, Blanket Fort Radio sends out a quiet wish for sweet dreams, silly adventures in your sleep, and a bright happy morning tomorrow.',
  },
  {
    cat: 'Bedtime', title: 'Whispering Moon Sign-Off', cue: 'owl', cueLabel: 'Cue Owl',
    text: 'This is your friendly DJ signing off from 107.7 Cozy FM. The moon is up, the fort is snug, and all the toys are tucked in safe. Goodnight, Blanket Fort!',
  },
];
