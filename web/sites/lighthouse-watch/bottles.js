// 26 drifting message-in-a-bottle coastal notes & real lighthouse facts, plus Morse presets.

export const WEATHERS = [
  { id: 'sunset', label: 'Sunset', sky: ['#2a3972', '#c86874', '#ffbe70'], sea: ['#1f4b78', '#112c4e'], fog: 0.08, rain: 0, stars: 0.25 },
  { id: 'fog', label: 'Sea Fog', sky: ['#52667a', '#8aa0b4', '#b6c8d8'], sea: ['#3c586e', '#263c50'], fog: 0.72, rain: 0, stars: 0 },
  { id: 'storm', label: 'Stormy', sky: ['#141d32', '#263854', '#40566e'], sea: ['#16344c', '#0b1c2c'], fog: 0.28, rain: 1, stars: 0 },
  { id: 'night', label: 'Starry Night', sky: ['#070f28', '#122452', '#1f3e72'], sea: ['#0d2848', '#07162e'], fog: 0.06, rain: 0, stars: 1 },
];

export const MORSE_SIGNALS = [
  { word: 'HI', code: '.... ..', reply: 'A passing sailboat blinks back "HI!" with its mast lantern!' },
  { word: 'SAFE', code: '... .- ..-. .', reply: 'The harbour tug toots twice — safe passage ahead!' },
  { word: 'WAVE', code: '.-- .- ...- .', reply: 'A migrating humpback whale breaches and waves its tail fluke!' },
  { word: 'HOME', code: '.... --- -- .', reply: 'The ferry crew waves glowing mugs from the warm deck!' },
];

export const BOTTLES = [
  { id: 'b01', kind: 'fact', glass: '#58c4b6', title: 'The Magic of Fresnel Lenses', from: 'Keeper’s Almanac', body: 'In 1822, Augustin-Jean Fresnel invented a beehive-shaped glass lens made of rings and prisms. It bends a single lamp’s glow into a beam visible over 30 kilometres away!' },
  { id: 'b02', kind: 'note', glass: '#84d8a2', title: 'A Puffin’s Grocery List', from: 'Puffin Rock', body: 'Dear Finder: Need 14 shiny sand-eels, one cosy burrow pebble, and a tiny raincoat. Signed, Barnaby Puffin.' },
  { id: 'b03', kind: 'fact', glass: '#6bb8e8', title: 'Every Lighthouse Has Its Own Blink', from: 'Maritime Chart', body: 'No two neighbouring lighthouses flash the same pattern! Sailors count the seconds between flashes to tell exactly which rocky headland they are passing.' },
  { id: 'b04', kind: 'note', glass: '#f0b65a', title: 'Hello From the Tugboat', from: 'Captain Otto of the S.S. Kettle', body: 'Thank you for sweeping your beam over Barnacle Shoal tonight! We made it to the harbour before our cocoa went cold.' },
  { id: 'b05', kind: 'fact', glass: '#74d2c4', title: 'Stripes Are Daytime Signals', from: 'Coastal Handbook', body: 'Lighthouses are painted with bold red stripes, spirals, or black diamonds—called "daymarks"—so sailors can recognise them even in bright afternoon sunshine.' },
  { id: 'b06', kind: 'note', glass: '#a8d8f0', title: 'An Otter’s Favourite Stone', from: 'Kelp Cove', body: 'I floated on my back for two hours juggling three smooth pebbles. If you see a blue speckled one, please toss it back gently!' },
  { id: 'b07', kind: 'fact', glass: '#5eb4d8', title: 'Why Foghorns Sound So Deep', from: 'Sound of the Sea', body: 'Low, deep notes travel much farther through thick fog droplets than high squeaky notes. That is why a foghorn bellows like a sleepy giant whale!' },
  { id: 'b08', kind: 'note', glass: '#8ed49c', title: 'Secret Seagull Recipe', from: 'Gull Pier', body: 'Step 1: Look adorable. Step 2: Stare politely at a sandwich. Step 3: Accept one crumb with dignity.' },
  { id: 'b09', kind: 'fact', glass: '#e8c474', title: 'The Lighthouse of Alexandria', from: 'Ancient Wonders', body: 'Over 2,200 years ago, the Pharos of Alexandria towered over 100 metres tall in Egypt, using a blazing fire and polished bronze mirror to guide wooden ships.' },
  { id: 'b10', kind: 'note', glass: '#78b8e6', title: 'Whale Song Postcard', from: 'Deep Blue Channel', body: 'Hoooooo-eeeee-oooo! (Translation: The water is wonderfully cool tonight and your lighthouse beam looks like a dancing star.)' },
  { id: 'b11', kind: 'fact', glass: '#64c8b0', title: 'Floating on Mercury?', from: 'Engineering Notes', body: 'Long ago, giant heavy Fresnel lenses floated in shallow baths of liquid mercury so a tiny clockwork weight could spin them smoothly with almost zero friction!' },
  { id: 'b12', kind: 'note', glass: '#f2c88c', title: 'The Hermit Crab Swap', from: 'Tidepool #4', body: 'Attention crabs: Slightly roomy spiral whelk shell available near the mossy boulder. Great ocean view!' },
  { id: 'b13', kind: 'fact', glass: '#8cc4e8', title: 'Spiral Staircases Built for Wind', from: 'Stone Mason’s Guide', body: 'Round stone lighthouse towers let crashing storm waves and howling gales wrap smoothly around them instead of pushing flat against a wall.' },
  { id: 'b14', kind: 'note', glass: '#74d6a8', title: 'Paper Boat Dispatch', from: 'Harbour Bench', body: 'I folded a newspaper boat and launched it at low tide. If it sailed past your lighthouse, tell it I am very proud of it!' },
  { id: 'b15', kind: 'fact', glass: '#68a8dc', title: 'How Sea Glass Is Made', from: 'Beachcomber Notes', body: 'Tumbled by sand and ocean waves for decades, sharp broken glass wears down into smooth, frosted jewel-like pebbles called sea glass.' },
  { id: 'b16', kind: 'note', glass: '#e6b87a', title: 'Message From a Sleepy Seal', from: 'Sunbeam Skerry', body: 'Bork! The rocks are warm today. Tomorrow I plan to nap on the other side of the rock. Wish me luck.' },
  { id: 'b17', kind: 'fact', glass: '#60c4c0', title: 'Lightships for Sandbars', from: 'Harbour History', body: 'Where the ocean floor was too sandy or deep to build a stone tower, sailors anchored bright red "lightships" with tall lantern masts right over the waves!' },
  { id: 'b18', kind: 'note', glass: '#9ad4ee', title: 'The Knitting Sailor', from: 'Ferry Starlight', body: 'Dropped one bright yellow mitten overboard while waving at a dolphin. If a lobster is wearing it, he may keep it.' },
  { id: 'b19', kind: 'fact', glass: '#7cc898', title: 'Morse Code Across the Waves', from: 'Signal Book', body: 'Ships and lighthouses used blinking Aldis signal lamps to chat in Morse dots and dashes—even when radio static filled the stormy sky!' },
  { id: 'b20', kind: 'note', glass: '#f0ce78', title: 'Starfish Club Meeting', from: 'Beneath the Pier', body: 'Minutes of meeting: Everyone held onto the rock very tightly. Five arms agreed this was a lovely Tuesday.' },
  { id: 'b21', kind: 'fact', glass: '#5caad6', title: 'Migrating Whales Follow the Coast', from: 'Ocean Naturalist', body: 'Every spring and autumn, humpback and grey whales travel thousands of kilometres along coastlines—and lighthouse keepers have counted them for generations!' },
  { id: 'b22', kind: 'note', glass: '#84d6b4', title: 'The Baker’s Buoy', from: 'Harbour Bakery', body: 'Dear Keeper: Fresh cinnamon buns are cooling on the windowsill whenever your watch ends. Follow your nose!' },
  { id: 'b23', kind: 'fact', glass: '#70bee0', title: 'Bioluminescent Waves', from: 'Night Sea Guide', body: 'Sometimes waves glow electric blue in the dark! That sparkle comes from millions of tiny drifting plankton called dinoflagellates.' },
  { id: 'b24', kind: 'note', glass: '#e8b668', title: 'A Compass That Points to Pancakes', from: 'Young Explorer', body: 'My pocket compass keeps spinning near the rocks, so I drew a lighthouse on my map instead. Yours is the brightest one!' },
  { id: 'b25', kind: 'fact', glass: '#64c4a2', title: 'Solar-Powered Sentinels', from: 'Modern Coast Guard', body: 'Today, most lighthouses run automatically on clean solar panels and super-bright LEDs—yet their welcoming beams still mean "welcome home" to every sailor.' },
  { id: 'b26', kind: 'note', glass: '#96c8f2', title: 'A Toast to the Keeper', from: 'All the Little Boats', body: 'Through golden sunsets, pea-soup fog, and starry midnight swells, thank you for keeping the lantern shining!' },
];
