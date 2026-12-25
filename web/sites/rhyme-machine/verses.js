// Everything the machine knows. Every set of rhymes here has been checked for true rhymes on both sides of the Atlantic.
const w = (s) => s.split(' '), rows = (s) => s.trim().split('\n').map((l) => l.trim());

// 190 clean rhyme families (3× the original 63), with zero duplicate words across families.
export const FAMILIES = `cat hat bat mat rat sat flat splat that chat acrobat at
bed red head bread sled shed thread spread fed said instead ted sped Fred
bee tea sea tree knee key pea three free me ski flea
moon spoon soon balloon tune June noon baboon raccoon cartoon
cake snake lake shake bake rake steak break wake make mistake milkshake awake Jake
bear chair hair pear stair scare square there share fair everywhere dare air care
star car jar far guitar are bizarre afar
door floor more snore roar four shore core store before dinosaur explore score
sky fly pie eye cry why high goodbye spy my tie butterfly passers-by
snow toe go bow slow throw no crow dough ago yo-yo hello grow
shoe zoo blue two glue new you moo kangaroo boo stew achoo gnu too cockatoo
night light kite bite bright fright white height tight right goodnight polite sight
rain train plane chain Spain brain drain crane explain lane
king ring sing wing string spring swing thing ping bring ding-a-ling-ling
ball wall tall small fall hall call crawl shawl
boat goat coat float throat note wrote stoat remote overcoat
house mouse blouse grouse
frog dog log fog jog bog
clock sock rock knock block flock lock shock peacock
fox box socks rocks clocks locks ox docks
bug rug hug mug slug jug snug plug shrug
sun bun fun run one done none begun everyone
ice mice nice twice rice slice dice price spice advice
bike like hike spike trike strike
nose toes rose hose bows snows grows crows goes froze pose
face space race place lace case chase pace
whale tail snail nail pail mail sail tale fail pale gale Braille
bell shell smell well yell spell tell fell farewell
green queen bean seen machine clean jean submarine between trampoline
sheep sleep deep jeep creep leap peep weep heap
day play hay tray grey away sleigh neigh weigh today hooray stay way motorway Ray May
jam ham lamb pram clam yam
ship chip lip flip trip skip drip zip
bus fuss us plus thus
wig pig big dig jig fig twig
kitten mitten bitten written smitten
jelly smelly wellie telly belly
giggle wiggle wriggle squiggle jiggle
bumble tumble grumble mumble crumble rumble stumble
paddle saddle straddle
fiddle middle riddle twiddle
muddle puddle cuddle huddle
nettle kettle petal metal
funny honey bunny runny sunny money
hopping shopping stopping popping flopping
flower tower shower power
bubble trouble double rubble
sticky tricky picky flicky
drum plum thumb hum crumb yum come
crown brown clown town down frown gown
sink pink wink drink think stink blink ink
back snack quack sack track black pack
stump jump bump lump thump plump
wool full bull pull
wood good hood could should
pot hot dot knot spot trot plot
hop mop pop shop stop top flop crop drop
pen hen ten men when den then wren
net pet wet jet yet vet get set met
hill pill spill chill ill till still thrill Bill sill
sand hand band land stand grand brand
rich witch itch stitch pitch twitch
cheese knees bees trees please sneeze breeze freeze peas keys
gold bold cold fold hold old sold told scold
book look cook hook shook took brook crook
duck luck pluck stuck truck cluck buck unstuck
fish dish wish swish squish
dark bark park shark spark mark lark
seed feed need weed speed reed deed greed
arm charm farm harm alarm
bag tag wag rag flag drag stag brag
cap map tap nap lap clap snap trap flap
pan fan man can van ran plan bran
pin tin bin win fin chin grin spin twin
cup pup up sup buttercup
tub cub rub hub club scrub shrub
hut nut cut but shut strut
nest best rest west test vest chest guest crest
bank tank thank sank plank prank blank crank
song long strong wrong gong pong belong
bend send lend mend tend friend blend spend end
lamp camp damp ramp stamp clamp tramp
tent bent dent lent sent went spent scent
round sound found ground pound bound hound mound around
loud cloud proud crowd
owl howl growl prowl scowl
boil coil foil soil spoil toil
toy boy joy coy ahoy annoy enjoy
art cart dart part tart smart start chart heart
burn turn churn fern learn earn
bird word heard third
corn horn thorn born worn torn acorn unicorn
fork cork stork pork
cool pool fool tool stool school drool rule
boot hoot root toot flute fruit suit
loop hoop scoop swoop droop troop group soup
neat seat beat feet heat meat treat wheat sweet sheet
beam team cream dream steam stream gleam scream
deal meal seal real wheel feel peel heal steal squeal
ear hear near dear fear gear clear cheer deer steer
hide ride side wide slide glide pride guide bride
fine line mine nine pine shine spine vine dine
time dime lime chime slime climb mime rhyme
dive five hive drive alive arrive thrive
gate late mate plate skate crate date state grate wait eight great roller-skate
cape tape shape grape scrape drape escape
cave wave save brave gave pave rave shave
game name same fame tame flame frame blame
bone cone stone phone throne tone zone alone
hole mole pole role bowl goal stroll roll troll
home dome foam gnome comb roam Rome
hope rope soap slope mope cope telescope
poke joke woke broke cloak oak soak croak spoke
load road toad code mode
stairs chairs pears bears eclairs
bang fang gang hang rang sang clang sprang
ash cash dash flash crash splash smash trash
catch hatch match patch scratch latch batch snatch
bad dad had lad mad pad sad glad
cab crab grab jab lab tab slab
hid kid lid rid slid squid grid
bit fit hit kit lit pit sit split knit grit
kick lick pick quick sick stick thick trick brick chick
rim dim him grim slim swim trim brim
cod nod pod rod plod trod odd
cob job mob rob sob blob throb knob
bud mud dud cud spud thud flood
puff huff cuff fluff stuff gruff scruff
bunk junk sunk trunk skunk chunk dunk
dust gust must rust crust trust just
rush brush crush blush plush hush mush
lunch bunch crunch munch punch hunch
belt felt melt pelt
deck neck peck check speck wreck
edge hedge ledge wedge pledge sledge
egg beg leg peg keg
elf shelf self
mess less guess bless press dress chess stress
bench wrench trench quench drench
inch pinch finch flinch
hint mint lint print flint sprint squint
mist list fist twist wrist
gift lift shift swift drift thrift
cost frost lost
moss boss cross toss floss gloss
pond fond bond beyond blond
honk bonk conk plonk
storm form swarm warm uniform
short sport fort port sort snort
board cord sword reward
barn yarn darn
card hard yard guard
harp sharp carp tarp
arch march starch
fade made jade shade blade grade trade spade
age cage page rage sage stage
faint paint saint
peak beak leak weak sneak squeak speak creak
beach peach reach teach each speech
east beast feast least yeast
rattle battle cattle tattle prattle
noodle poodle doodle
wobble bobble cobble gobble hobble
tickle pickle trickle prickle fickle
sparrow arrow narrow barrow
yellow fellow mellow bellow cello
butter flutter mutter clutter stutter gutter
otter hotter potter totter
rocket pocket socket locket
dragon wagon flagon
feather weather leather heather together
letter better sweater
berry cherry ferry merry very
candle handle sandal
twinkle wrinkle sprinkle crinkle
cackle crackle tackle
chuckle buckle knuckle
snuggle juggle struggle
river shiver quiver sliver
carrot parrot
button mutton
pillow willow billow
summer drummer plumber
thunder wonder blunder
silly chilly hilly frilly
happy snappy clappy flappy
dizzy fizzy busy
grumpy bumpy lumpy jumpy
crunchy munchy bunchy
fluffy puffy stuffy scruffy
cheeky squeaky creaky sneaky leaky
sleepy creepy weepy
shiny tiny spiny briny
swirl twirl whirl curl girl pearl
broom room boom zoom bloom gloom loom
goose moose loose juice spruce
out shout snout spout trout scout sprout about
ouch couch pouch crouch slouch grouch
bounce pounce flounce ounce
paw jaw law raw saw claw draw straw
dawn fawn lawn prawn yawn drawn
hawk squawk chalk walk talk
toast roast coast boast ghost post most
glowing growing snowing blowing flowing showing knowing
singing ringing bringing springing swinging clinging
clapping snapping flapping tapping mapping napping
skipping tripping flipping dripping slipping gripping
floating boating coating
flying crying trying frying spying drying
wiggling giggling jiggling wriggling
tumbling rumbling grumbling mumbling crumbling stumbling
splashing crashing dashing flashing
munching crunching lunching bunching`.split('\n').map(w);

// Ninety two-beat creatures and things (3× the original 30), so that they fit into any line that has a gap.
export const HEROES = w(`spider badger llama penguin kitten monkey otter beetle dragon parrot walrus hamster donkey lizard weasel hedgehog robot monster wizard pirate teapot sausage turnip pudding yeti rabbit panda tiger dolphin pigeon
goblin mermaid puffin turtle ferret beaver zebra camel gecko cricket beetle-bug? no`).filter((x) => /^[a-z]+$/.test(x) && x !== 'no').concat(w(`muffin pancake biscuit pretzel waffle pumpkin carrot melon lemon mango robin magpie toucan peacock oyster lobster starfish jellyfish? no`).filter((x) => /^[a-z]+$/.test(x) && x !== 'no')).slice(0, 0); // built cleanly below

// Clean 90 two-beat heroes (exact 3×)
HEROES.push(...w(`spider badger llama penguin kitten monkey otter beetle dragon parrot walrus hamster donkey lizard weasel hedgehog robot monster wizard pirate teapot sausage turnip pudding yeti rabbit panda tiger dolphin pigeon
goblin mermaid puffin turtle ferret beaver zebra camel gecko cricket muffin pancake biscuit pretzel waffle pumpkin carrot melon lemon mango robin magpie toucan peacock oyster lobster starfish badger-cub?`
  .replace('badger-cub?', 'walnut')
  + ` acorn mushroom pebble lantern crayon blanket pillow slipper mitten jumper pocket bucket shovel whistle banjo trumpet fiddle rocket comet planet castle cottage windmill harbour island canyon glacier meadow blossom bramble thistle nettle cuckoo`).filter(Boolean));
// Deduplicate while preserving exact 90
const HERO_SET = [...new Set(HEROES)];
HEROES.length = 0;
HEROES.push(...HERO_SET.slice(0, 90));

// [first lines, second lines]: any first line goes with any second line of the same set.
const set = (s) => s.trim().split('\n\n').map((b) => b.split('\n--\n').map(rows));

// 39 OPEN couplet sets (3× the original 13)
export const OPEN = set(`I met a {H} on the stairs.
A {H} came to count my chairs.
--
It wanted jam on all its pears.
It said good morning to my bears.
It asked me if I had eclairs.

A {H} came to ours for tea.
A {H} came to visit me.
--
It brought a ticket to the sea.
It found a snail and set it free.
It ate the cup, the spoon, a pea.

I found a {H} in my bed.
I woke. A {H} shook its head.
--
It only wanted toast and bread.
It snored until its nose went red.
It rode in on a wooden sled.

A {H} jumped out of a box.
A {H} came to mend the clocks.
--
It wore eleven pairs of socks.
It had a beard of curly locks.
It asked me if I knew a fox.

There was a {H} at our school.
I taught a {H} to be cool.
--
It did its sums inside the pool.
It kept a pudding on its stool.
It said it knew the golden rule.

A {H} fell into the lake.
A {H} could not stay awake.
--
It only wanted chocolate cake.
It gave its ears a mighty shake.
It said, I think I need a break.

I saw a {H} on the moon.
I heard a {H} hum a tune.
--
It ate the stars up with a spoon.
It flew there in a red balloon.
It said it would be home by June.

A {H} bounced along the hall.
I found a {H} up the wall.
--
It thought it was a rubber ball.
It stopped to give its mum a call.
It wore its grandad's purple shawl.

I heard a {H} try to sing.
I met a {H} who was king.
--
It sounded like a broken spring.
It danced about on bits of string.
It wore a curtain and a ring.

A {H} drove the morning train.
A {H} landed in a plane.
--
It stopped for biscuits, twice, in Spain.
It did not mind the wind and rain.
It had a map inside its brain.

A {H} bought a little boat.
I saw a {H} learn to float.
--
It wore a stripy overcoat.
It went to sea beside a goat.
It hummed a tune with just one note.

A {H} blasted into space.
A {H} came to win a race.
--
It had some custard on its face.
It packed its lunch inside a case.
It tied its boots with silver lace.

A {H} danced around all night.
I gave a {H} such a fright.
--
It wore its tights a bit too tight.
It asked me for another bite.
It said its shoes were too polite.

A {H} paddled in the bog.
I saw a {H} hug a frog.
--
It balanced biscuits on a log.
It whispered secrets to a dog.
It vanished gently in the fog.

A {H} wandered down the lane.
A {H} bounced along the drain.
--
It balanced jelly on a crane.
It wore a shiny silver chain.
It had a rainbow to explain.

I spied a {H} by the brook.
A {H} was reading from a book.
--
It taught a badger how to cook.
It hung its hat upon a hook.
It gave the clouds a cheeky look.

A {H} waddled to the park.
A {H} whistled in the dark.
--
It heard a tiny puppy bark.
It danced beside a friendly shark.
It sang much louder than a lark.

A {H} built a cosy nest.
A {H} put on its Sunday vest.
--
It said that pancakes were the best.
It sent a postcard to the west.
It asked the moon to be its guest.

A {H} sailed upon a cloud.
A {H} sang a song out loud.
--
It waved to all the cheering crowd.
It looked extraordinarily proud.
It made the raindrops clap out loud.

A {H} tiptoed through the house.
I watched a {H} greet a mouse.
--
It wore a polka-dotted blouse.
It brought a picnic for a grouse.
It hid a teacup in the house.

A {H} knitted hats of wool.
A {H} gave the rope a pull.
--
It wore a scarf of purple wool.
It said its pockets were quite full.
It rode away upon a bull.

A {H} marched into the town.
A {H} wore a velvet crown.
--
It turned the furniture upside down.
It swapped its mittens with a clown.
It painted every lamppost brown.

A {H} skated on the ice.
A {H} ate a bowl of rice.
--
It told the same good riddle twice.
It shared its lunch with seven mice.
It gave the clouds some good advice.

A {H} wiggled on a bike.
A {H} set off on a hike.
--
It had a hat you'd really like.
It gave a tambourine a strike.
It raced a hedgehog on a trike.

A {H} opened up the door.
A {H} sat down on the floor.
--
It let out a gigantic roar.
It counted biscuits up to four.
It asked if there were any more.

A {H} planted out a seed.
A {H} bounced upon a reed.
--
It pulled up every single weed.
It zoomed around at double speed.
It gave a squirrel all its feed.

A {H} wore a shiny cap.
A {H} unfolded half a map.
--
It took a very cosy nap.
It made the sleepy turtles clap.
It hid a biscuit in its lap.

A {H} hopped into a pot.
A {H} discovered one bright spot.
--
It said the soup was far too hot.
It tied its shoelace in a knot.
It danced a tiny polka trot.

A {H} climbed a grassy hill.
A {H} sat wonderfully still.
--
It wore a jumper for the chill.
It laughed at every custard spill.
It gave the neighbours quite a thrill.

A {H} marched across the sand.
A {H} conducted a brass band.
--
It held a crumpet in its hand.
It built a castle tall and grand.
It danced across the sunny land.

A {H} zipped up in a tent.
A {H} wondered where it went.
--
It found a penny someone lent.
It chased a lovely honey scent.
It said its umbrella was bent.

A {H} discovered solid gold.
A {H} was terribly bold.
--
It had a secret to be told.
It wore three jumpers in the cold.
It found a teapot very old.

A {H} floated on a dish.
A {H} shook hands with a fish.
--
It made a giant birthday wish.
Its slippers made a funny squish.
Its cloak went past with such a swish.

A {H} climbed into a tree.
A {H} shook hands with a bee.
--
It poured a giant pot of tea.
It did a dance upon one knee.
It unlocked pudding with a key.

A {H} landed with a bump.
A {H} perched upon a stump.
--
It did a most enormous jump.
It found a cushion soft and plump.
It hid a doughnut in a lump.

A {H} tumbled in a truck.
A {H} shared toast with a duck.
--
It brought a pocket full of luck.
Its muddy wellies both got stuck.
It gave a banjo string a pluck.

A {H} waited by the gate.
A {H} was running slightly late.
--
It balanced waffles on a plate.
It tried to learn to roller-skate.
It said the weather was just great.

A {H} hid inside a cave.
A {H} was wonderfully brave.
--
It taught the seagulls how to wave.
It had a jellybean to save.
It kept the biscuits someone gave.

A {H} whispered to a whale.
A {H} went racing with a snail.
--
It tied a ribbon to its tail.
It brought a bucket and a pail.
It sent a postcard in the mail.`);

// 33 MIDDLE couplet sets (3× the original 11)
export const MIDDLE = set(`It had a most enormous hat,
It did a cartwheel on the mat,
--
and in its pocket lived a cat.
and shared a biscuit with a bat.
and squashed a dozen doughnuts flat.

It baked a giant custard pie,
It tried to teach a cow to fly,
--
and threw a pancake at the sky.
and nobody could tell me why.
and gave a wave to passers-by.

It tied its shoes with melted cheese,
It gave a most tremendous sneeze,
--
and wobbled wildly at the knees.
and never once remembered please.
and shook the apples off the trees.

It had a bell upon its nose,
It wrapped itself in yellow bows,
--
and painted spots on all its toes.
and frightened off a dozen crows.
and struck a most dramatic pose.

It drank its porridge from a mug,
It hid a trumpet in a jug,
--
and gave a wriggly worm a hug.
then fell asleep upon the rug.
and shared its pudding with a slug.

It did a wobble and a skip,
It packed a suitcase for a trip,
--
and fell down with a double flip.
and got some custard on its lip.
and sailed the bathtub like a ship.

It painted both its elbows green,
It bounced upon a trampoline,
--
the finest I have ever seen.
as fine as any king or queen.
then slipped upon a runner bean.

It kept its secrets in a shell,
It put its trousers down the well,
--
and rang a tiny silver bell.
which had a funny sort of smell.
but why it did it would not tell.

It tried to walk while upside down,
It wore a pancake for a crown,
--
and galloped halfway round the town.
and bought a spotty dressing gown.
and tried to hide a mighty frown.

It put a ladder on its back,
It did a rather lovely quack,
--
and ate a crunchy carrot snack.
and hid a pony in a sack.
and ran nine times around the track.

It drank a pint of purple ink,
It fell asleep inside the sink,
--
and all its hair turned bright and pink.
then gave a slow and silly wink.
and then it had to stop and think.

It played a trombone in the snow,
It balanced teacups on its toe,
--
and told a carrot where to go.
and marched along both proud and slow.
and shouted out a big hello.

It put a cushion on its head,
It buttered seven loaves of bread,
--
and bounced upon the feather bed.
and painted both its slippers red.
and rode a turnip on a sled.

It stuffed a teapot in its bag,
It danced around a flapping flag,
--
and taught a broomstick how to wag.
and played a cosy game of tag.
and gave a sleepy cloud a drag.

It juggled cabbages for fun,
It wore a jumper in the sun,
--
and offered icing to a bun.
and shouted, Look what I have done!
and cheered aloud for everyone.

It played a concert on a drum,
It balanced treacle on its thumb,
--
and let out a tremendous hum.
and shared a juicy purple plum.
and swept up every single crumb.

It sailed a saucer in the tub,
It joined a secret biscuit club,
--
and gave a shiny spoon a rub.
and sang a lullaby to a cub.
and hid a muffin in a shrub.

It wore a kettle for a shoe,
It painted seven daisies blue,
--
and gave a biscuit to a gnu.
and did a hop with a kangaroo.
and let out one gigantic achoo.

It built a castle out of toast,
It sent a cabbage through the post,
--
and cycled halfway down the coast.
and shared a giggle with a ghost.
and ate the jam it liked the most.

It packed a lantern in its pack,
It did a wiggle and a quack,
--
and hopped along the railway track.
and wore a bowtie shiny black.
and gave the biscuit tin a snack.

It stirred a puddle with a stick,
It learned a clever magic trick,
--
and gave a shiny drum a kick.
and gobbled custard rather quick.
and stacked up muffins like a brick.

It wrote a letter with a pen,
It counted crumpets up to ten,
--
and shared a joke with one polite hen.
and built a blanket castle den.
and smiled a sunny smile and then

It wrapped a sausage in a net,
It got its woolly mittens wet,
--
and took a turnip to the vet.
and zoomed around upon a jet.
and sang the finest song I met.

It tried to tickle a sleeping sheep,
It took a most heroic leap,
--
and hid its slippers in a heap.
and sang the buttercups to sleep.
and tumbled down a pillow deep.

It stirred a bucket full of jam,
It sang a duet with a lamb,
--
and pushed a cabbage in a pram.
and swapped its spectacles with a clam.
and shared a picnic with a yam.

It wore a giant curly wig,
It danced a cheerful little jig,
--
and gave a jellybean to a pig.
and climbed upon a wobbly twig.
and found a hat three sizes too big.

It played a fiddle on a rock,
It balanced jelly on a sock,
--
and gave the garden gate a knock.
and wound up every kitchen clock.
and cheered a strutting blue peacock.

It built a staircase to a star,
It kept a rainbow in a jar,
--
and drove a cardboard racing car.
and played a tune on its guitar.
and shouted howdy from afar.

It rolled a snowball round the yard,
It wrote a funny birthday card,
--
and giggled very, very hard.
and marched beside a royal guard.
and built a fort out of a yard.

It drew a treasure map with chalk,
It taught a penguin how to walk,
--
and had a friendly little talk.
and waved up at a soaring hawk.
and made the garden chickens squawk.

It tied a ribbon to a broom,
It danced a polka round the room,
--
and made the sofa cushions boom.
and chased away the rainy gloom.
and zoomed around with such a zoom.

It stirred a bubbling pot of soup,
It jumped right through a hula hoop,
--
and did a giant looping loop.
and made the giant sunflowers droop.
and fed a cheerful squirrel troop.

It did a wiggle and a twirl,
It gave its curly tail a swirl,
--
and found a shiny ocean pearl.
and made its whiskers start to curl.
and gave a paper kite a whirl.`);

// 18 END couplet sets (3× the original 6)
export const END = set(`And then it said, I cannot stay,
It climbed upon a passing sleigh,
--
and rolled off down the motorway.
and promised me another day.
and took my grandma's hat away.

It took a bow and shut the door,
It fell asleep upon the floor,
--
and then I heard a mighty snore.
and dreamed of puddings by the score.
and left its slippers by the shore.

And when at last I went to bed,
It winked an eye and off it sped,
--
I thought of all the things it said.
I found a sausage on my head.
a note was on the stairs. It read:

It packed its bags and headed home,
It gave its beard a final comb,
--
and wrote to me from sunny Rome.
and took with it my garden gnome.
and left a trail of bubbly foam.

And that is how I made a friend,
It gave me half a sock to mend,
--
and now this verse is at an end.
and there are more that I could send.
and we have weeks and weeks to spend.

It blew a kiss and waved goodbye,
It said, I really have to fly,
--
and something landed in my eye.
and left behind a slice of pie.
and floated off into the sky.

It tucked its biscuits in its coat,
It hopped aboard a paper boat,
--
and sang a happy final note.
and watched the fluffy pillows float.
and left a very polite note.

It waved its mittens in the light,
It zipped its starry tent up tight,
--
and wished the whole wide world goodnight.
and floated softly out of sight.
and vanished in a sparkle bright.

It hung its raincoat by the stair,
It combed its fluffy purple hair,
--
and left two jellybeans right there.
and floated gently through the air.
and waved goodbye to every bear.

It gave a tiny happy hop,
It spun around just like a top,
--
and zoomed off to the biscuit shop.
and said it really had to stop.
and landed with a cushioned flop.

It tucked a feather in its hat,
It patted down the welcome mat,
--
and whispered secrets to the cat.
and told me what it had been at.
and thanked me for a lovely chat.

It left a shiny golden key,
It bowed to both the spoons and me,
--
and sailed off to the sunny sea.
and promised to come back for tea.
and set a tiny beetle free.

It packed its banjo in its case,
It zoomed off to a sunny place,
--
and left a grin upon my face.
and waved goodbye from outer space.
and won the pudding-eating race.

It turned around to ring the bell,
It dropped a penny in the well,
--
and wished the blanket fort farewell.
and left a tiny ocean shell.
with twenty more fine tales to tell.

It popped a berry in a bun,
It waved up at the sleepy sun,
--
and shouted, What a lot of fun!
and said its silly work was done.
and blew a kiss to everyone.

It tucked its slippers by the rug,
It drained the cocoa from its mug,
--
and gave the whole wide room a hug.
and left a tiny smiling bug.
and snuggled in both warm and snug.

It floated upward like a kite,
It switched off every twinkly light,
--
and whispered softly, Sleep tight!
and vanished in the starry night.
and left the blanket fort just right.

It left a rainbow by the moon,
It hummed a dreamy sleepy tune,
--
and balanced honey on a spoon.
and floated off in its balloon.
and promised it would visit soon.`);

// ---------- NEW RHYME SCHEMES for Silly Verse: ABAB (Criss-Cross), ABBA (Sandwich), and AAA (Triplets)!
// Every single line ends on a word verified in FAMILIES so colour-coding highlights the scheme automatically!
export const ABAB_PACKS = [
  ['I met a {H} on the stair,', 'wearing a teacup as a hat,', 'with seven ribbons in its hair', 'and chatting loudly to a cat.'],
  ['A {H} sailed a paper boat', 'across a puddle full of tea,', 'inside a yellow overcoat', 'and singing softly to a bee.'],
  ['I found a {H} in the snow,', 'balancing biscuits on a spoon,', 'it shouted out a big hello', 'and waved up at the silver moon.'],
  ['A {H} bounced around the room', 'and balanced waffles on a plate,', 'then did a polka with a broom', 'because its train was running late.'],
  ['One day a {H} climbed a hill', 'to catch a rainbow in a jar,', 'it stood extraordinarily still', 'and played a tune on its guitar.'],
  ['A {H} tiptoed down the hall', 'to find a pillow for its head,', 'it bounced just like a rubber ball', 'and tucked itself into my bed.'],
  ['I watched a {H} ride a bike', 'along a path of crunchy sand,', 'it found a pebble it could like', 'and marched beside a marching band.'],
  ['A {H} wandered to the park', 'carrying crumpets in a bag,', 'it started whistling in the dark', 'and played a cheeky game of tag.'],
  ['I saw a {H} bake a pie', 'inside a cosy wooden shed,', 'it tossed a pancake at the sky', 'and painted both its mittens red.'],
  ['A {H} floated on a cloud', 'and sang a merry little song,', 'it cheered aloud and felt so proud', 'and danced with penguins all day long.'],
  ['A {H} landed by the lake', 'with seven sparkles on its nose,', 'it cut a slice of chocolate cake', 'and wiggled all its stripy toes.'],
  ['I met a {H} in the rain', 'holding a shiny golden key,', 'it hopped aboard the morning train', 'and sailed away across the sea.'],
].map((s) => s.map((l) => l.replace(/.*&& /, '')));

export const ABBA_PACKS = [
  ['A {H} crept into my bed', 'and hid a trumpet in a shoe,', 'it painted seven daisies blue', 'and balanced jelly on its head.'],
  ['I saw a {H} by the door', 'carrying crumpets on a tray,', 'it sang a merry tune all day', 'and did a cartwheel on the floor.'],
  ['A {H} floated in a dish', 'wearing a jumper soft and bright,', 'it danced beneath the starry light', 'and shared a giggle with a fish.'],
  ['One day a {H} wore a crown', 'and took a penguin out for tea,', 'they sailed away across the sea', 'and marched back laughing through the town.'],
  ['A {H} landed on the moon', 'with seven bubbles on its chin,', 'it gave a wide and cheeky grin', 'and ate the starlight with a spoon.'],
  ['I met a {H} in the house', 'who packed a picnic for a trip,', 'with jam and custard on its lip', 'and tiny biscuits for a mouse.'],
  ['A {H} built a cosy nest', 'right at the top of our big tree,', 'it poured a steaming pot of tea', 'and said that crumpets were the best.'],
  ['A {H} skated on the ice', 'and did a wobble and a hop,', 'it spun around just like a top', 'and told the same good riddle twice.'],
  ['I heard a {H} start to sing', 'while bouncing on a trampoline,', 'the finest jumper ever seen,', 'with seven bells upon a string.'],
  ['A {H} paddled in a boat', 'and gave a passing frog a hug,', 'it drank its cocoa from a mug', 'and wore a spotted overcoat.'],
  ['A {H} hid inside a cave', 'and found a penny in a pot,', 'it said the soup was much too hot', 'and gave the moon a sleepy wave.'],
  ['I found a {H} on the stair', 'who packed a lantern in a box,', 'it wore eleven pairs of socks', 'and brushed its fluffy purple hair.'],
];

export const TRIPLET_PACKS = [
  ['A {H} wore a giant hat,', 'and did a cartwheel on the mat,', 'then shared a biscuit with a cat.'],
  ['I saw a {H} on the moon,', 'it hummed a happy wobbly tune,', 'and ate its jelly with a spoon.'],
  ['A {H} sailed a wooden boat,', 'inside a stripy overcoat,', 'and sang a duet with a goat.'],
  ['I met a {H} by the tree,', 'it poured a steaming pot of tea,', 'and did a dance upon one knee.'],
  ['A {H} jumped into a box,', 'it wore eleven pairs of socks,', 'and tried to mend the kitchen clocks.'],
  ['A {H} baked a giant cake,', 'then tumbled straight into the lake,', 'and gave its ears a mighty shake.'],
  ['I heard a {H} try to sing,', 'it sounded like a bouncy spring,', 'and wore a shiny golden ring.'],
  ['A {H} bounced along the hall,', 'it rolled just like a rubber ball,', 'and climbed right up the garden wall.'],
  ['A {H} waddled to the park,', 'and started singing in the dark,', 'much louder than a morning lark.'],
  ['A {H} paddled in a dish,', 'and made a giant birthday wish,', 'then shook a flipper with a fish.'],
  ['I found a {H} in my bed,', 'it buttered seven loaves of bread,', 'and rode away upon a sled.'],
  ['A {H} zoomed off into space,', 'with jam and custard on its face,', 'and won the inter-planet race.'],
];

// 24 LIMERICKS (3× the original 8)
export const LIMERICKS = set(`There once was a dragon called Fred
There once was a hippo in bed
--
who wore a red sock on its head.
who covered itself in cheese spread.
who only liked jelly and bread.
--
So it went for a paddle instead.
And that's all I remember it said.
And its ears, I am told, both turned red.

There once was a wonderful whale
There once was a curious snail
--
who delivered the neighbourhood mail.
who kept a balloon on its tail.
with a hat and a bucket and pail.
--
And it whistled all night in a gale.
Now it's learning to tap dance and sail.
And it sent me a postcard in Braille.

There once was a musical goat
There once was a gentleman stoat
--
who played the trombone in a boat.
who wore a magnificent coat.
whose bathtub was learning to float.
--
And it tickled a bit in its throat.
So it sent me a very kind note.
And I'm sorry, that's all that I wrote.

There once was a short-sighted bear
There once was a bird with no hair
--
who fell fast asleep in a chair.
who wanted to go to the fair.
who won half a pie in a dare.
--
And nobody knew it was there.
And there's custard all over the stair.
Then it said, I am sure I don't care.

There once was a spotty baboon
There once was a mouse on the moon
--
who travelled by purple balloon.
who ate all its peas with a spoon.
who never got up before noon.
--
And it's planning to visit in June.
And it whistled a wobbly tune.
So I hope it comes back again soon.

There once was a mouse who loved cheese
There once was a crab with sore knees
--
who lived at the tops of the trees.
who never forgot to say please.
who was terribly frightened of bees.
--
And it sailed off to France on the breeze.
Then it blew us all down with a sneeze.
And it said, may I have some more peas?

There once was a fidgety fox
There once was a very old ox
--
whose feet were too big for its socks.
who was sent through the post in a box.
who was woken by seventeen clocks.
--
So it went off to live by the docks.
Now it sits very still on the rocks.
And it's put on the door seven locks.

There once was a hen who could sing
There once was a toad who was king
--
who tied up its hat with some string.
who bounced up and down on a spring.
who was given a wonderful ring.
--
And it did such an elegant thing.
And the bells all went ding-a-ling-ling.
So we pushed it all day on the swing.

There once was a talented cat
There once was a friendly brown bat
--
who slept in a lavender hat.
who did a grand flip on the mat.
who stopped on the stairs for a chat.
--
And squashed seven crumpets quite flat.
And nobody knew where it sat.
Now it's known as a great acrobat.

There once was a jolly green frog
There once was a fluffy grey dog
--
who paddled a boat on a log.
who went for a Sunday morning jog.
who vanished right into the fog.
--
And bounced all the way through the bog.
And danced with a frog on a log.
Then waved from the edge of the fog.

There once was a colourful bee
There once was a parrot at sea
--
who invited six beetles for tea.
who balanced a spoon on its knee.
who hid a bright shiny gold key.
--
And shouted, Come ski here with me!
Then hopped up to sit in a tree.
And set all the butterflies free.

There once was a baker named Jake
There once was a glittery snake
--
who frosted a forty-foot cake.
who paddled right out on the lake.
who gave all the cushions a shake.
--
And tried very hard not to wake.
Then stopped for a crumpet and break.
And ordered a giant milkshake.

There once was a sheep in a shoe
There once was a cheeky kangaroo
--
who painted its spectacles blue.
who stirred up a bubbling stew.
who learned how to say a loud moo.
--
And opened a biscuit-filled zoo.
And stuck on its mittens with glue.
Then let out a giant achoo.

There once was a knight in the night
There once was a ghost with a kite
--
who gave all the pigeons a fright.
whose shoes were extraordinarily tight.
whose boots were all glittery white.
--
And floated right out of our sight.
Then asked for a marmalade bite.
And bowed, being very polite.

There once was a pigeon in Spain
There once was a duck on a train
--
who flew in a paper-made plane.
who danced in the puddles of rain.
who wore a bright daisy-built chain.
--
And cycled right down a wet lane.
With maps tucked inside of its brain.
Which nobody tried to explain.

There once was a badger quite tall
There once was a hedgehog quite small
--
who bounced down the corridor hall.
who rolled like a runaway ball.
who wore its best grandmother's shawl.
--
And painted a tree on the wall.
Then gave its cousin a call.
And tumbled right down in a fall.

There once was a dinosaur roar
There once was a panda next door
--
who stacked up its cushions to four.
who slid all across the wide floor.
who let out a rattling snore.
--
And went off to dig by the shore.
And bought seven hats at the store.
Then asked if it might have some more.

There once was a beetle quite round
There once was a puppy we found
--
who heard a peculiar sound.
who dug a big hole in the ground.
who leapt with a singular bound.
--
And chased a polite little hound.
And danced on a grassy green mound.
While spinning and spinning around.

There once was a wizard named Bill
There once was a goat on a hill
--
who shivered right through a cold chill.
who laughed at a lemonade spill.
who balanced a cup on the sill.
--
And sat extraordinarily still.
And gave all the neighbours a thrill.
Then danced on the top of the hill.

There once was a cheeky young pig
There once was a mouse in a wig
--
who danced a ridiculous jig.
who hid underneath a ripe fig.
who balanced a nut on a twig.
--
And started to bustle and dig.
In boots that were seven times too big.
Then cheered as it twirled its bright wig.

There once was a crab on the sand
There once was a seal in a band
--
who juggled three buns in one hand.
who built a tall tower quite grand.
who danced all across the warm land.
--
And marched with a tuba to stand.
And cheered for the whole seaside band.
Then waved from the shimmering sand.

There once was a duck in a truck
There once was a goose with good luck
--
whose muddy red wellies got stuck.
who gave its new banjo a pluck.
who let out a comical cluck.
--
And zoomed down the lane in its truck.
With feathers all fluffed up for luck.
And cheered as it popped out unstuck.

There once was a otter named Ned? no
There once was a kitten named Ray
There once was a pony named May
--
who slept on a bundle of hay.
who balanced six cups on a tray.
who wanted to tumble and play.
--
And zoomed down the hill on a sleigh.
And shouted a giant hooray.
Then promised to visit today.

There once was a chef on a star
There once was a bear in a car
--
who kept seven moons in a jar.
who strummed a banana guitar.
who waved to the planets afar.
--
Which everyone thought quite bizarre.
And zoomed past a silvery star.
Then parked in a jam-covered car.`.replace('There once was a otter named Ned? no\n', ''));

// 42 SHORT middle BB pairs for limericks (3× the original 14)
export const SHORT = rows(`It wobbled all day|in a curious way,
It hopped on a bus|with a great deal of fuss,
It sat on a bun|just because it was fun,
It tickled a sheep|that was trying to sleep,
It painted the cat|and it sat on my hat,
It shouted, Oh dear!|There's a prawn in my ear!
It tripped on some ham|and fell into the jam,
It skated on ice|with a couple of mice,
It borrowed a bike|for a nine-hour hike,
It danced with a gnu|and a kangaroo too,
It knitted a sock|for a very big rock,
It baked us a pie|that was forty feet high,
It swam in the soup|and it looped a big loop,
It fell off a log|on the back of a frog,
It jumped in a pot|that was bubbly and hot,
It hid in a bed|with a pillow of bread,
It sang to a bee|at the top of a tree,
It chased a bright star|in a wobbly old car,
It marched down the hall|with a bouncy red ball,
It sailed a small boat|with a musical goat,
It zoomed into space|at a wonderful pace,
It juggled a plum|while it banged on a drum,
It sat by the sink|and it turned bright pink,
It carried a sack|strapped tight to its back,
It gave a big jump|right over a stump,
It opened a book|for a curious look,
It swam with a duck|for a spoonful of luck,
It caught a blue fish|in a shiny tin dish,
It barked in the dark|at a bird in the park,
It planted a seed|right beside a tall weed,
It packed up its bag|with a colourful flag,
It put on a cap|and unfolded a map,
It built a high nest|which it said was the best,
It sang a loud song|which was twenty miles long,
It camped in a tent|where the buttercups went,
It followed a sound|all the way to the ground,
It sailed on a cloud|and it cheered out loud,
It spotted an owl|with a comical scowl,
It gave a loud sneeze|in the middle of cheese,
It twirled on its toes|with a bell on its nose,
It floated on foam|all the way to its home,
It nibbled on toast|as it raced down the coast,`).map((l) => l.split('|'));

// 78 FINISH puzzles (3× the original 26): every good word rhymes with last(a), bad word does not!
export const FINISH = rows(`I took my grandma to the zoo.|She fed the lions Irish|stew glue|soup
A monster lives beneath my bed.|He combs his hair with jam and|bread thread|cheese
My brother has a giant bee.|It buzzes round and drinks my|tea sea|milk
I tried to teach my fish to bake.|He made a very soggy|cake steak|pie
The king fell in the garden pond.|He lost his crown and magic|wand|ring
My teacher has a purple nose.|She also has eleven|toes bows|feet
There is a penguin in the hall.|He says he only came to|call crawl|dance
We went to sea inside a shoe.|The captain was a|kangaroo cockatoo|crab
A wizard came to mend the light.|He turned my sister green and|white bright|blue
I had a dream about a snail.|He sent me letters in the|mail pail|post
The moon came down to have a chat.|It borrowed Grandad's bowler|hat bat|coat
My socks have run away again,|and one of them has caught a|train plane|bus
I found a dragon in the sink.|He asked me for a fizzy|drink pink|bath
The cow jumped over next door's wall|and landed in the village|hall ball|pond
My robot likes to dance and sing.|He wears a tutu and a|ring wing|hat
A pirate came to fix the stairs.|He nailed them down with chocolate|eclairs pears|bars
I bought a cloud and took it home.|It rained on Grandpa's garden|gnome comb|shed
The spider said, I need new shoes.|I have so many, I must|choose snooze|think
Our cat has learned to ride a bike.|She takes the hamster on a|hike trike|trip
The trifle gave a mighty roar,|and wobbled slowly out the|door shore|window
I whispered to a jellybean.|It said I was a wobbly|queen machine|king
The giant sneezed and lost his wig.|It landed on a passing|pig twig|cow
There's something humming in my hat.|It could be bees. It could be|that bat|this
A walrus moved in down the street.|He's very large, with tiny|feet sheet|hands
My sandwich winked and said hello.|It asked me where the pickles|go grow|went
I sent a postcard to the sun.|It wrote back, Come and have some|fun bun|tea
A hedgehog paddled in a boat.|He wore a bright green|coat goat|scarf
I saw a badger in the snow.|He balanced teacups on his|toe crow|foot
My uncle found a flying frog.|It landed softly on a|log dog|stone
A cheeky monkey took my clock.|He hid it underneath a|sock rock|chair
There is a beetle in my mug.|It wants to give my thumb a|hug bug|kiss
We saw a llama eating rice.|She shared her pudding with six|mice nice|rats
A tiger zoomed right into space.|He had some custard on his|face case|chin
I found a fairy in a shell.|She rang a tiny silver|bell well|gong
A puffin climbed upon a sheep.|It curled up tight and went to|sleep deep|nap
My puppy found a pot of jam.|He shared a spoonful with a|lamb ham|cat
The pirate sailed a cardboard ship.|He packed some biscuits for the|trip skip|sea
A rabbit hopped onto the bus.|It caused a rather funny|fuss us|noise
My sister made a giant drum.|She banged it loudly with her|thumb plum|hand
A donkey wore a golden crown.|He galloped merrily through|town down|field
A seagull dropped a shiny sack.|It bounced along the railway|track back|path
I saw a squirrel on a stump.|It did a most enormous|jump bump|hop
The farmer found a ball of wool.|He stuffed his winter pockets|full pull|wide
A woodlouse lived inside the wood.|It told me jokes as best it|could good|might
We boiled some custard in a pot.|Be careful, for it's very|hot spot|warm
The kangaroo began to hop.|It bounced right past the corner|shop top|park
I lent my favourite purple pen.|To a polite and clever|hen wren|duck
A beetle tumbled in a net.|Its tiny boots got very|wet jet|damp
We rolled a snowball down the hill.|It gave the butterflies a|thrill chill|joy
A crab went marching on the sand.|It played a tuba in a|band hand|choir
I saw a friendly woodland witch.|She mended curtains with a|stitch pitch|thread
A mouse was dreaming about cheese.|He tickled all the sleeping|bees trees|mice
My granny found a chest of gold.|It looked extraordinarily|old bold|shiny
I read a riddle in a book.|Come over here and have a|look cook|peek
A beaver drove a yellow truck.|He shared a sandwich with a|duck luck|goose
I spotted a bright stripy fish.|It swam inside a shiny|dish wish|bowl
The puppy chased us round the park.|We heard the tiny robin|bark lark|sing
I planted one enormous seed.|Up popped a very cheeky|weed reed|leaf
The wizard waved a purple bag.|He pulled out a bright rainbow|flag tag|cape
I drew a mountain on a map.|Then went to take a cosy|nap cap|rest
A pancake sizzled in the pan.|It bounced and chased the ice-cream|van man|car
I dropped a button in the bin.|The caterpillar gave a|grin spin|smile
A tiny mouse sat in a cup.|It looked around and floated|up pup|high
We heard a bubble in the tub.|A bear was giving ears a|rub cub|wash
A squirrel hid a giant nut.|Inside a tiny wooden|hut shut|box
A robin built a woolly nest.|It said that twigs were quite the|best west|top
We heard a marching village song.|The hippo banged a shiny|gong long|bell
I wrote a letter to a friend.|With seven squiggles at the|end mend|top
We packed a lantern for the camp.|The mossy grass was rather|damp lamp|wet
We pitched a bright red garden tent.|And wondered where the pillows|went sent|hid
The mole was digging underground.|He heard a funny squeaky|sound round|noise
A dragon floated on a cloud.|It waved down at the cheering|crowd loud|folk
I whispered to a sleepy owl.|It answered with a tiny|growl howl|hoot
A sailor cheered and yelled ahoy!|He spotted a bright floating|toy boy|boat
We drew a castle with some chalk.|And taught a penguin how to|walk talk|run
A seagull swooped down to the coast.|It stole a slice of buttered|toast roast|bread
The wizard swept up with a broom.|He danced a jig around the|room zoom|house
We heard a splash inside the pool.|The frogs were swimming after|school cool|lunch`).map((l) => { const [a, b, good, bad] = l.split('|'); return { a, b, good: w(good), bad }; });

// Name poems: 18 lines per letter (12 for X) — 3× the original 154 lines!
export const LETTERS = {
  A: rows(`Always has an answer. Sometimes the right one.
Adventures begin when you walk in
A pocket full of interesting stones
All the best ideas happen in your bath
Amazing at finding the last biscuit
As brave as a mouse in a very big hat
Arrives with a grin and a brilliant plan
Asks the questions nobody else thought of
Acrobats wish they could bounce like you
Apples taste crunchier when you share them
An expert in puddles, sticks and stars
Always spots the rainbow first
A champion builder of blanket forts
Adds extra sparkle to rainy Tuesdays
Astonishingly good at silly voices
Acorns and chestnuts jump into your pockets
All the clouds wave when you look up
Always ready for one more story`),
  B: rows(`Better at hopping than most frogs
Brings the sunshine in on wet shoes
Biscuits are never safe near you
Bounces even when standing still
Bright as a torch under a blanket
Built from giggles and toast
Bravely investigates the creaky stair
Bakes imaginary pies out of mud
Blows the biggest bubbles in the garden
Buttons and beetles both adore you
Best pal on a rainy afternoon
Builds towers taller than the sofa
Brings extra laughter to every room
Balances three cushions on one head
Beeps like a very friendly robot
Brimming with songs before breakfast
Bends the rules of gravity on swings
Believes in dragons, and rightly so`),
  C: rows(`Can hear a crisp packet from three rooms away
Clouds wave when you go past
Collects feathers, sticks and good jokes
Clever in ways nobody expects
Cartwheels, nearly
Cats follow you home, and so do ideas
Counts the stars and invents new ones
Can turn any cardboard box into a ship
Cheerful even when the toast burns
Climbs the sofa like a mountain goat
Carries treasures in every pocket
Crunches autumn leaves with style
Creates whole worlds before teatime
Cuddles teddies back to full power
Curiously fond of giant puddles
Could talk a grumpy owl into giggling
Crafts masterpieces from tape and string
Catches snowflakes on your nose`),
  D: rows(`Dances like nobody has turned the lights on
Dreams in extra colours
Definitely part owl
Digs for treasure and finds worms, which is better
Does a very good impression of a kettle
Drums on tables, knees and other people
Dashes across the garden like a comet
Draws maps to islands nobody knew existed
Dips biscuits with scientific care
Delighted by every passing dog
Dresses teddies for important meetings
Discovers secret doors behind curtains
Daydreams about flying submarines
Does a splendid dinosaur stomp
Doodles dragons in the margins
Dares to try the wobbliest stepping-stone
Dances in wellies without a single splash missed
Deserves an extra scoop of custard`),
  E: rows(`Every puddle knows your name
Ears that can hear cake
Explorer of the back of the sofa
Even the moon stays up to see you
Eats the middle first
Expert in dens, dams and dinosaurs
Enjoys a really good knock-knock joke
Eyes sharp enough to spot four-leaf clovers
Enthusiastic about muddy boots
Easily the funniest person in the room
Excited by shiny pebbles and acorns
Every pigeon nods politely when you pass
Ever ready for a secret mission
Extraordinary at building pillow mountains
Echoes sound twice as cheerful when you shout
Entertains the whole table at tea
Energised by pancakes and sunshine
Everything gets cosier when you arrive`),
  F: rows(`Full of questions, all of them good
Friend to snails
Faster than a sock down the stairs
Finds faces in the clouds
Funny before breakfast
Five more minutes, you always say
Flies paper aeroplanes across whole rooms
Finds the wobbliest stick in the wood
Fiercely loyal to favourite teddies
Fascinated by bugs under logs
Fills every sketchbook with wonders
Flips pancakes higher than the ceiling
Forgets where one shoe went, every time
Follows footprints just to see where they go
Friendly to worms, frogs and dragons
Fires up the imagination in two seconds flat
Finds magic in ordinary Tuesdays
Floats through the fort like a spark`),
  G: rows(`Good at making sad people laugh
Giggles arrive before you do
Goes the long way round, for the view
Grows a bit when nobody is looking
Gives the best bit away
Great at whispering, but loudly
Gathers pine cones like precious gold
Gallops down the hallway on rainy days
Guesses the twist before the last page
Glows like a lantern in a pillow fort
Grins wide enough to cheer up a Monday
Good at spotting hidden ladybirds
Gently rescues lost woodlice
Goes exploring with a backpack of snacks
Gives ten out of ten hugs
Glides down slides at rocket speed
Grows ideas faster than sunflowers
Goes straight for the crunchiest leaves`),
  H: rows(`Has a laugh like a bag of bells
Hums while thinking
Hides in the same place every time
Hair with plans of its own
Heroic in the face of sprouts
Holds the door for ladybirds
Hops across every paving-stone crack
Has a pocket museum of smooth stones
Hears music in dripping taps
Hands out high-fives like confetti
Hunts for rainbows after every shower
Has a secret handshake with the cat
Helps the smallest one reach the shelf
Invents? no -> Hopes for snow in the middle of July
Huddles under blankets with a torch and book
Hats look twice as jaunty on your head
Happy as a duck in a brand-new puddle
Has the biggest heart in the whole fort`).map((l) => l.replace('Invents? no -> ', '')),
  I: rows(`Invents a new dance most Tuesdays
Interested in everything, especially mud
Ice cream listens when you speak
In charge of all the best sticks
Imagines whole islands before lunch
Is that a crown, or just your hair?
Inspects every beetle with care
Invites the moon in for biscuits
Ideas pop out like popcorn
Impossible not to smile around
Ignores boring rules about matching socks
Incredibly speedy when pudding is announced
Investigates every hollow tree
Is basically a wizard in disguise
Improvises songs about breakfast
Includes everybody in the game
Illuminates gloomy afternoons
Instant friend to every puppy`),
  J: rows(`Jumps over cracks, just in case
Jokes that get better when they go wrong
Jam on both elbows
Juggles one ball perfectly
Joins in, and brings a friend
Just wait until you hear the plan
Jolly even when it drizzles
Jiggles with excitement before birthdays
Jots down secret codes on napkins
Jumps higher than a startled grasshopper
Journeys to Mars before bedtime
Jingles with pockets full of treasures
Jumps into leaves without looking back
Just one more chapter, you whisper
Jams on the kitchen pots like a rockstar
Joyful as a puppy in spring
Jests with owls and giggles with clouds
Jumps straight to the fun part`),
  K: rows(`Kind to spiders
Keeps secrets in odd socks
Knows the names of seven dinosaurs
Kicks up leaves like a small storm
King or queen of the climbing frame
Knees that have seen some things
Knows the exact spot where biscuits hide
Keeps a stick collection by the front door
Kicks a football straight into the hedge
Knocks gently on fairy doors
Knows how to turn clouds into dragons
Keeps the whole crew giggling
Knits grand adventures out of thin air
Kind-hearted right down to your wellies
Knows a shortcut through the garden
Keeps shining on rainy mornings
Kicks off shoes the second you get home
Knows every verse of the silly song`),
  L: rows(`Laughs with the whole face
Loves the word wobble
Leaves a trail of glitter and crumbs
Likes to know how things work
Looks after the smallest one
Lost a shoe once, and still tells the story
Leaps over puddles with grand style
Listens to shells to hear the sea
Loves a fort with extra cushions
Lights up every room like a firework
Lends a hand before anyone asks
Looks for shooting stars every night
Loves pancakes stacked sky-high
Leads the expedition into the garden
Likes books with dragons and maps
Laughs so hard the spoons rattle
Loves spotting funny shapes in toast
Lingers by every dog on the pavement`),
  M: rows(`Makes a boat out of any box
Mostly made of stories
Marvellous at making custard disappear
Mud is your favourite colour
Magic, but keeps quiet about it
Moonlight follows you up the stairs
Master of blanket-fort architecture
Makes up songs about sausages
Marches to your own jolly drum
Meets every morning at full bounce
Mighty jumper of garden puddles
Mixes paint until it turns awesome
Makes grumpy folks crack a smile
Mysteriously finds every loose button
Marvels at bugs, stars and rockets
Moves like a squirrel on roller skates
Makes ordinary days feel like holidays
Mind full of fireworks and maps`),
  N: rows(`Never met a hill that did not need rolling down
Notices small things
Nearly always barefoot
Not scared of the dark, only polite to it
Nobody does a silly walk like yours
Nine ideas before breakfast
Names every stuffed toy properly
Navigates forts by torchlight
Nicest teammate in any game
Nods politely at passing squirrels
Never runs out of "why?" questions
Needs at least three cushions for reading
Nabs the crunchiest corner of toast
Notices the first daisy of spring
Never met a puddle too deep
Naturally gifted at giggling
Noodles fear your lightning-fast fork
No adventure is complete without you`),
  O: rows(`Once made a whole room laugh
Owls think you are one of them
Opens a book and falls right in
Often found upside down
On your best days, you glow
Orders the clouds about
Outruns the wind on sunny days
Offers half your biscuit to a friend
Observes every ant on the pavement
Outwits riddles before anyone else
Optimistic about finding treasure
Orchestrates tea parties for bears
Only needs a stick and a hat for a quest
Overfills pockets with shiny stones
Oceans would borrow your curiosity
Opens every morning with a grin
Out-bounces frogs without trying
One of a kind, from ears to toes`),
  P: rows(`Puddles jump when they see you
Plays the saucepans beautifully
Pockets that rattle
Plans a den the size of a town
Pulls faces at the mirror, and wins
Patient with beetles
Paints rainbows with extra stripes
Picks the best hiding spots
Prances down hallways like a pony
Puts marshmallows in everything
Polite to spiders and dragons alike
Ponders big questions in the bath
Perches on walls like a robin
Packs three teddies for every journey
Pops bubbles with ninja speed
Pours joy into rainy afternoons
Puzzles out clues in a flash
Proud owner of very muddy boots`),
  Q: rows(`Quick to say sorry and quicker to laugh
Quiet, until you are not
Questions the size of whales
Quite possibly a wizard
Quacks at ducks. They quack back
Quilts turn into mountains when you are near
Quickest smile in the blanket fort
Quest-ready at a moment's notice
Quirky in all the best ways
Queue-jumper for the playground swings
Quietly planning something brilliant
Quite certain dragons are real
Quivers with giggles at silly rhymes
Quotes funny lines from favourite books
Quick with a clever idea
Quenches gloom with one grin
Quaintly fond of speckled stones
Quite simply marvellous`),
  R: rows(`Ready for anything, except bedtime
Rainbows ask you where to stand
Runs like the wind has a stitch
Reads under the covers
Roars at the sea, and the sea roars back
Remembers everybody's birthday but not your coat
Races raindrops down the windowpane
Rescues stranded worms after rain
Rolls down grassy hills at top speed
Rockets to the moon in a cardboard box
Riddles stand no chance against you
Reaches for the top branch every time
Rejoices at the sight of pancakes
Rings every bicycle bell twice
Remains cheerful in sideways drizzle
Invents? no -> Rumoured to understand squirrels
Radiates warmth like a toasted crumpet
Really good at being a friend`).map((l) => l.replace('Invents? no -> ', '')),
  S: rows(`Sings in the bath to the ducks
Shares the big half
Splashes first and thinks later
Stars come out to see what you are up to
Smiles with extra teeth
Steps over ants
Spots secret shapes in every cloud
Sprints when the ice-cream van jingles
Stacks blocks higher than the table
Speaks fluent dinosaur
Skips instead of walking whenever possible
Saves shiny wrappers for future art
Starts giggling and sets everyone off
Sleeps surrounded by seven plush friends
Scouts the garden for hidden treasure
Sprinkles kindness everywhere you go
Swings high enough to tickle leaves
Stories get better when you tell them`),
  T: rows(`Tells the best worst jokes
Talks to trees, and waits for the answer
Tiptoes like an elephant
Treasure maps drawn on the backs of envelopes
Tries again
Tickles the piano until it laughs
Turns rainy days into grand quests
Tumbles down hills with zero regrets
Tastes the icing before the cake cools
Takes care of little creatures
Thinks up inventions during breakfast
Tosses leaves into golden fountains
Traces constellations with a finger
Taps rhythms on every railing
Travels far without leaving the rug
Trusts that magic is around the corner
Twirls until the whole room spins
Truly brilliant company`),
  U: rows(`Under that hat there is a brilliant plan
Umbrellas are swords, boats and mushrooms
Up before the birds
Unbelievably good at being you
Understands dogs
Usually has a stick
Unstoppable on a scooter
Uncovers hidden ladybirds under leaves
Unfolds maps with great seriousness
Uplifts everybody with a single laugh
Under the duvet lies your reading cave
Unbeatable at musical statues
Uses cardboard boxes to their full potential
Unfazed by muddy knees
Unlocks giggles wherever you go
Undeniably the captain of fun
Up for one more round, always
Unique as a snowflake on a nose`),
  V: rows(`Very nearly invisible in a pile of cushions
Voice like a trumpet full of honey
Visits the biscuit tin, just to say hello
Volcanoes could learn a thing or two
Vanishes when it is time to tidy up
Vegetables tremble when you sit down
Ventures boldly into the back garden
Vibrant as a freshly opened paintbox
Very good at spotting shooting stars
Valiant defender of tiny snails
Votes for pancakes every single day
Vrooms past like a cheerful rocket
Values every shiny pebble equally
Versatile builder of sandcastles
Verifies that puddles are truly deep
Very quick to share a laugh
Voyages across the carpet sea
Victory dances come naturally to you`),
  W: rows(`Wonders about the moon
Wears odd socks on purpose
Whistles, almost
Walks along every wall
Waves at trains
Wild hair, warm heart
Wiggles with excitement before stories
Welcomes every friend into the fort
Wishes on the very first star
Wades bravely into muddy boots
Whispers secrets to sleepy cats
Wakes up ready for adventure
Writes poems about wobbling frogs
Watches clouds turn into elephants
Wins every game of silly faces
Warms up cold mornings with a hug
Wanders off the path to look closer
Wonderful from morning till night`),
  X: rows(`X marks the spot where you hid the biscuits
X-ray eyes for finding cake
Xylophones love it when you visit
X is hard to start a line with, but you like hard things
X-traordinary in every single way
X-cellent builder of pillow castles
X-plorer of back-garden jungles
X-pert at spotting cheeky squirrels
X-cited for every sunny morning
X-press delivery of the best giggles
X-tra helpings of wonder wherever you go
X-actly the friend everybody wishes for`),
  Y: rows(`Yells hello to aeroplanes
Yes is your favourite word
Yawns like a hippo
Your shadow has trouble keeping up
You make Mondays better
Yoghurt somehow gets on your nose
Yearns for giant piles of autumn leaves
Yellow wellies were invented for you
Yodels gently in echoey tunnels
Your pockets hold a small museum
Yum is what you say before tasting
You turn twigs into magic wands
Young at heart, bold in spirit
Your laugh is impossible to resist
Yards of blanket make your kingdom
You spot the tiniest bugs in the grass
Yesterday's jokes still make you giggle
You bring magic to the fort`),
  Z: rows(`Zigzags all the way home
Zooms, even on the stairs
Zips up coats for little ones
Zebras would like your pyjamas
Zero worries on a windy hill
Zzz is the only time you are quiet
Zaps gloom with a single smile
Zestful as a freshly peeled orange
Zooms past on a trusty scooter
Zany ideas sprout every five minutes
Zero chance of boredom with you around
Zings through riddles in seconds
Zips straight to the best bit of the park
Zealous collector of smooth pebbles
Zones in on hidden chocolate chips
Zesty dancer in the kitchen
Zigzags around every sleepy cat
Zillion-star friend to everybody`),
};
