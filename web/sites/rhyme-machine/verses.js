// Everything the machine knows. Every set of rhymes here has been checked against a pronouncing dictionary, and sets that only rhyme on one side of the Atlantic were left out.
const w = (s) => s.split(' '), rows = (s) => s.trim().split('\n').map((l) => l.trim());
export const FAMILIES = `cat hat bat mat rat sat flat splat that chat acrobat
bed red head bread sled shed thread spread fed said instead ted
bee tea sea tree knee key pea three free me ski flea
moon spoon soon balloon tune June noon baboon raccoon cartoon
cake snake lake shake bake rake steak break wake make mistake milkshake
bear chair hair pear stair scare square there share fair everywhere dare
star car jar far guitar are bizarre
door floor more snore roar four shore core store before dinosaur explore
sky fly pie eye cry why high goodbye spy my tie butterfly
snow toe go bow slow throw no crow dough ago yo-yo hello
shoe zoo blue two glue new you moo kangaroo boo stew achoo
night light kite bite bright fright white height tight right goodnight polite
rain train plane chain Spain brain drain crane explain lane
king ring sing wing string spring swing thing ping bring
ball wall tall small fall hall call crawl shawl
boat goat coat float throat note wrote stoat remote
house mouse blouse grouse
frog dog log fog jog bog
clock sock rock knock block flock lock shock peacock
fox box socks rocks clocks locks ox
bug rug hug mug slug jug snug plug shrug
sun bun fun run one done none begun everyone
ice mice nice twice rice slice dice price spice advice
bike like hike spike trike strike
nose toes rose hose bows snows grows crows goes froze
face space race place lace case chase
whale tail snail nail pail mail sail tale fail pale
bell shell smell well yell spell tell fell
green queen bean seen machine clean jean submarine between trampoline
sheep sleep deep jeep creep leap peep weep heap
day play hay tray grey away sleigh neigh weigh today hooray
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
sticky tricky
drum plum thumb hum crumb yum come
crown brown clown town down frown
sink pink wink drink think stink blink
back snack quack sack track black pack
stump jump bump lump
wool full bull pull
wood good hood could should
pot hot dot knot spot
hop mop pop shop stop top flop
pen hen ten men when den then
net pet wet jet yet vet get
hill pill spill chill ill till still
sand hand band land stand grand
rich witch itch stitch pitch twitch
cheese knees bees trees please sneeze breeze freeze peas keys`.split('\n').map(w);

// Two-beat creatures and things, so that they fit into any line that has a gap.
export const HEROES = w('spider badger llama penguin kitten monkey otter beetle dragon parrot walrus hamster donkey lizard weasel hedgehog robot monster wizard pirate teapot sausage turnip pudding yeti rabbit panda tiger dolphin pigeon');
// [first lines, second lines]: any first line goes with any second line of the same set.
const set = (s) => s.trim().split('\n\n').map((b) => b.split('\n--\n').map(rows));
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
It said its shoes were too polite.`);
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
and then it had to stop and think.`);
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
and floated off into the sky.`);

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
So we pushed it all day on the swing.`);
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
It fell off a log|on the back of a frog,`).map((l) => l.split('|'));

// Finish the line: two endings that rhyme, and one that goes clunk.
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
I sent a postcard to the sun.|It wrote back, Come and have some|fun bun|tea`).map((l) => { const [a, b, good, bad] = l.split('|'); return { a, b, good: w(good), bad }; });

// Name poems: a line for every letter, said about whoever's name it is.
export const LETTERS = {
  A: rows(`Always has an answer. Sometimes the right one.
Adventures begin when you walk in
A pocket full of interesting stones
All the best ideas happen in your bath
Amazing at finding the last biscuit
As brave as a mouse in a very big hat`),
  B: rows(`Better at hopping than most frogs
Brings the sunshine in on wet shoes
Biscuits are never safe near you
Bounces even when standing still
Bright as a torch under a blanket
Built from giggles and toast`),
  C: rows(`Can hear a crisp packet from three rooms away
Clouds wave when you go past
Collects feathers, sticks and good jokes
Clever in ways nobody expects
Cartwheels, nearly
Cats follow you home, and so do ideas`),
  D: rows(`Dances like nobody has turned the lights on
Dreams in extra colours
Definitely part owl
Digs for treasure and finds worms, which is better
Does a very good impression of a kettle
Drums on tables, knees and other people`),
  E: rows(`Every puddle knows your name
Ears that can hear cake
Explorer of the back of the sofa
Even the moon stays up to see you
Eats the middle first
Expert in dens, dams and dinosaurs`),
  F: rows(`Full of questions, all of them good
Friend to snails
Faster than a sock down the stairs
Finds faces in the clouds
Funny before breakfast
Five more minutes, you always say`),
  G: rows(`Good at making sad people laugh
Giggles arrive before you do
Goes the long way round, for the view
Grows a bit when nobody is looking
Gives the best bit away
Great at whispering, but loudly`),
  H: rows(`Has a laugh like a bag of bells
Hums while thinking
Hides in the same place every time
Hair with plans of its own
Heroic in the face of sprouts
Holds the door for ladybirds`),
  I: rows(`Invents a new dance most Tuesdays
Interested in everything, especially mud
Ice cream listens when you speak
In charge of all the best sticks
Imagines whole islands before lunch
Is that a crown, or just your hair?`),
  J: rows(`Jumps over cracks, just in case
Jokes that get better when they go wrong
Jam on both elbows
Juggles one ball perfectly
Joins in, and brings a friend
Just wait until you hear the plan`),
  K: rows(`Kind to spiders
Keeps secrets in odd socks
Knows the names of seven dinosaurs
Kicks up leaves like a small storm
King or queen of the climbing frame
Knees that have seen some things`),
  L: rows(`Laughs with the whole face
Loves the word wobble
Leaves a trail of glitter and crumbs
Likes to know how things work
Looks after the smallest one
Lost a shoe once, and still tells the story`),
  M: rows(`Makes a boat out of any box
Mostly made of stories
Marvellous at making custard disappear
Mud is your favourite colour
Magic, but keeps quiet about it
Moonlight follows you up the stairs`),
  N: rows(`Never met a hill that did not need rolling down
Notices small things
Nearly always barefoot
Not scared of the dark, only polite to it
Nobody does a silly walk like yours
Nine ideas before breakfast`),
  O: rows(`Once made a whole room laugh
Owls think you are one of them
Opens a book and falls right in
Often found upside down
On your best days, you glow
Orders the clouds about`),
  P: rows(`Puddles jump when they see you
Plays the saucepans beautifully
Pockets that rattle
Plans a den the size of a town
Pulls faces at the mirror, and wins
Patient with beetles`),
  Q: rows(`Quick to say sorry and quicker to laugh
Quiet, until you are not
Questions the size of whales
Quite possibly a wizard
Quacks at ducks. They quack back
Quilts turn into mountains when you are near`),
  R: rows(`Ready for anything, except bedtime
Rainbows ask you where to stand
Runs like the wind has a stitch
Reads under the covers
Roars at the sea, and the sea roars back
Remembers everybody's birthday but not your coat`),
  S: rows(`Sings in the bath to the ducks
Shares the big half
Splashes first and thinks later
Stars come out to see what you are up to
Smiles with extra teeth
Steps over ants`),
  T: rows(`Tells the best worst jokes
Talks to trees, and waits for the answer
Tiptoes like an elephant
Treasure maps drawn on the backs of envelopes
Tries again
Tickles the piano until it laughs`),
  U: rows(`Under that hat there is a brilliant plan
Umbrellas are swords, boats and mushrooms
Up before the birds
Unbelievably good at being you
Understands dogs
Usually has a stick`),
  V: rows(`Very nearly invisible in a pile of cushions
Voice like a trumpet full of honey
Visits the biscuit tin, just to say hello
Volcanoes could learn a thing or two
Vanishes when it is time to tidy up
Vegetables tremble when you sit down`),
  W: rows(`Wonders about the moon
Wears odd socks on purpose
Whistles, almost
Walks along every wall
Waves at trains
Wild hair, warm heart`),
  X: rows(`X marks the spot where you hid the biscuits
X-ray eyes for finding cake
Xylophones love it when you visit
X is hard to start a line with, but you like hard things`),
  Y: rows(`Yells hello to aeroplanes
Yes is your favourite word
Yawns like a hippo
Your shadow has trouble keeping up
You make Mondays better
Yoghurt somehow gets on your nose`),
  Z: rows(`Zigzags all the way home
Zooms, even on the stairs
Zips up coats for little ones
Zebras would like your pyjamas
Zero worries on a windy hill
Zzz is the only time you are quiet`),
};
