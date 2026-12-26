// The questions. Each line: question | right answer | wrong | wrong | wrong | something interesting to know.
import { MORE1 } from './questions-more1.js';
import { MORE2 } from './questions-more2.js';
import { MORE3 } from './questions-more3.js';
import { MORE4 } from './questions-more4.js';
import { MORE5 } from './questions-more5.js';
const T = {
animals: ['Animals', '#ff8a3a', `
How many legs does a spider have?|8|6|10|4|A spider has eight legs. Insects have six, so a spider is not an insect.
What does a caterpillar turn into?|A butterfly or a moth|A worm|A beetle|A snail|It does it inside a case called a chrysalis or a cocoon.
Which of these animals can fly?|A bat|A penguin|An ostrich|A hippo|Bats are the only mammals that can truly fly.
What do we call a baby dog?|A puppy|A kitten|A cub|A calf|Puppies are born with their eyes shut. They open after about two weeks.
Which animal has a very long trunk?|An elephant|A giraffe|A rhino|A camel|An elephant's trunk is its nose and its top lip joined together.
What do pandas mostly eat?|Bamboo|Fish|Honey|Bananas|A giant panda can spend more than ten hours a day munching bamboo.
Which animal carries its baby in a pouch?|A kangaroo|A lion|A horse|A pig|A baby kangaroo is called a joey, and is about as big as a jellybean when it is born.
Where do most polar bears live?|In the Arctic, in the north|In the jungle|In the desert|In Antarctica, in the south|Polar bears and penguins never meet in the wild. They live at opposite ends of the Earth.
What does a bee collect from flowers?|Nectar and pollen|Seeds|Leaves|Petals|Honeybees turn the nectar into honey.
Which of these has a shell on its back?|A tortoise|A frog|A squirrel|An otter|A tortoise cannot climb out of its shell. It is part of its skeleton.
@
How many arms does an octopus have?|8|6|10|12|It also has three hearts, and blue blood.
What is a group of lions called?|A pride|A flock|A shoal|A herd|Most of the hunting in a pride is done by the lionesses.
Which is the fastest animal on land?|The cheetah|The lion|The horse|The ostrich|A cheetah can only keep up its top speed for a short dash.
What is the tallest animal in the world?|The giraffe|The elephant|The ostrich|The camel|A giraffe's neck usually has seven bones in it, the same as yours.
Which of these is a mammal?|A dolphin|A shark|A salmon|A penguin|Dolphins breathe air, and feed their babies milk.
What does nocturnal mean?|Awake at night|Lives in water|Eats only plants|Sleeps all winter|Owls, hedgehogs and most bats are up at night.
Which bird can turn its head almost all the way round?|An owl|A duck|A robin|A chicken|Owls cannot roll their eyes, so they turn their heads instead.
What is a baby swan called?|A cygnet|A gosling|A duckling|A chick|Baby swans sometimes ride on their parents' backs.
How do fish breathe under water?|With gills|With lungs|Through their fins|They hold their breath|Gills take oxygen out of the water.
Which animal builds dams across streams?|A beaver|An otter|A water vole|A heron|Beavers' front teeth never stop growing. All that gnawing keeps them short.
@
What is the biggest animal that has ever lived?|The blue whale|Tyrannosaurus rex|The African elephant|The giant squid|As far as anybody knows, not even a dinosaur weighed as much.
Which mammal lays eggs?|The platypus|The koala|The bat|The hedgehog|Only the platypus and the echidnas do it.
How many hearts does an octopus have?|3|1|2|8|Two of them pump blood through the gills.
What is a female fox called?|A vixen|A doe|A mare|A sow|Baby foxes are called cubs or kits.
What colour is a polar bear's skin, under its fur?|Black|White|Pink|Grey|And the hairs are not white. They are see-through.
Which bird can fly backwards?|A hummingbird|A swift|An eagle|A pigeon|Its wings can beat dozens of times every second.
What do we call any animal that has no backbone?|An invertebrate|A reptile|A rodent|A primate|Worms, insects, crabs and jellyfish are all invertebrates. Most animals are.
Where in the wild do lemurs live?|Madagascar|Brazil|Canada|Italy|Madagascar is a huge island beside Africa.
Which sea creature has no brain and no bones?|A jellyfish|A seal|An eel|A sea turtle|Jellyfish were around before the dinosaurs.
Which is the biggest of the big cats?|The tiger|The lion|The leopard|The jaguar|Every tiger's stripes are different, like fingerprints.`],
space: ['Space', '#6a5ae0', `
What is the Sun?|A star|A planet|A moon|A cloud|It looks so big because it is so much closer than all the other stars.
Which planet do we live on?|Earth|Mars|Venus|Saturn|It is the only planet we know of that has living things on it.
What goes round the Earth and lights up the night?|The Moon|The Sun|Mars|A comet|The Moon does not make its own light. It is lit up by the Sun.
What do astronauts wear outside in space?|A spacesuit|A raincoat|A swimsuit|A dressing gown|A spacesuit has its own air, and it keeps the astronaut from getting too hot or too cold.
Which planet has big bright rings that are easy to see?|Saturn|Mars|Earth|Mercury|The rings are made of bits of ice and rock.
What carries astronauts up into space?|A rocket|A hot air balloon|A helicopter|A submarine|It has to go very, very fast to stay up there.
What makes it day and night?|The Earth turning round|The Sun switching off|Clouds|The Moon getting in the way|It takes about 24 hours to turn round once.
Which of these is the biggest?|The Sun|The Earth|The Moon|Mars|More than a million Earths would fit inside the Sun.
What colour does Mars look?|Red|Green|Purple|White|It is covered in rusty dust.
What do we call a pattern of stars in the sky?|A constellation|A traffic jam|A galaxy|A rainbow|People have been drawing pictures between the stars for thousands of years.
@
How many planets go round our Sun?|8|7|10|12|Pluto used to be counted as the ninth. Now it is called a dwarf planet.
Which planet is closest to the Sun?|Mercury|Venus|Earth|Mars|It is not the hottest, though. That is Venus.
Which is the biggest planet going round our Sun?|Jupiter|Saturn|Earth|Neptune|All of the other planets put together would weigh less than Jupiter.
Who was the first person to walk on the Moon?|Neil Armstrong|Buzz Aldrin|Yuri Gagarin|Tim Peake|He stepped out in July 1969. Buzz Aldrin was next.
How long does the Earth take to go once round the Sun?|A year|A day|A week|A month|So on every birthday, you have been round the Sun one more time.
What is a shooting star really?|A bit of space rock burning up|A star that has fallen down|A rocket coming home|A planet that got lost|Many of them are no bigger than a grain of sand.
What is the name of our galaxy?|The Milky Way|The Big Dipper|Andromeda|The North Star|On a very dark night you can see it as a pale stripe across the sky.
What pulls you back down when you jump?|Gravity|Wind|Magnets|Your shoes|The Moon's gravity is weaker, so there you could jump much higher.
Why do astronauts float in the space station?|They are falling round and round the Earth|There is no air inside it|The floor is a giant magnet|They weigh less than feathers|The station and everybody in it are falling together, so it feels like floating.
What are the big round holes on the Moon called?|Craters|Volcanoes|Ponds|Tunnels|They were made by rocks crashing into it.
@
Which planet is the hottest?|Venus|Mercury|Mars|Jupiter|Its thick air traps the heat. It is hot enough there to melt lead.
Who was the first person in space?|Yuri Gagarin|Neil Armstrong|Valentina Tereshkova|Laika|He went once round the Earth in 1961. Laika was a dog.
Who was the first woman in space?|Valentina Tereshkova|Sally Ride|Amelia Earhart|Marie Curie|She went round the Earth 48 times in 1963.
About how long does sunlight take to reach us?|8 minutes|1 second|1 day|1 year|So you always see the Sun as it was a little while ago.
On which planet is a day longer than its year?|Venus|Mars|Saturn|Neptune|It spins so slowly that it gets round the Sun before it has turned once.
Which planet is tipped over so far that it spins on its side?|Uranus|Mars|Jupiter|Mercury|Something huge may have bumped into it long ago.
What is the biggest volcano we know of on any planet?|Olympus Mons, on Mars|Mount Etna, on Earth|Mount Everest, on Earth|A volcano on the Sun|It is more than twice as tall as Mount Everest. Everest is a mountain, but not a volcano.
What is a comet mostly made of?|Ice and dust|Fire|Gold|Gas flames|Its tail always points away from the Sun.
What is Titan?|A moon of Saturn|A star|A planet|A crater on Earth|It has lakes and rivers, but they are not water. They are liquid methane.
Why can nobody hear a shout in space?|There is no air to carry the sound|It is much too cold to talk|The stars are too noisy|Your voice freezes solid|Sound has to travel through something. Astronauts talk by radio.`],
body: ['You', '#ff5f8f', `
How many fingers and thumbs do most people have altogether?|10|8|12|5|Nobody else in the world has the same fingerprints as you. Not even a twin.
What do you use to smell things?|Your nose|Your elbow|Your ears|Your knees|Your nose does a lot of your tasting, too.
What pumps blood around your body?|Your heart|Your tummy|Your lungs|Your nose|It beats about 100,000 times a day.
What do your lungs do?|Breathe air|Think|Chew food|Hold up your legs|You have two of them, one on each side.
What is the hard part inside your arm?|Bone|Wood|Plastic|Hair|Bones are alive, and they can mend themselves.
Which part of you does the thinking?|Your brain|Your heart|Your feet|Your hair|It looks like a big wrinkly walnut, and it is quite squishy.
What should you do to keep your teeth healthy?|Brush them|Paint them|Tickle them|Shake them|Twice a day, for about two minutes each time.
What do your eyelids do when you blink?|Keep your eyes wet and clean|Help you to hear|Keep your nose warm|Make you taller|You blink many times a minute, and hardly ever notice.
Which of these do we do when we are tired?|Yawn|Sneeze|Hiccup|Clap|Yawning is catching. You may be doing one now.
Which sense do you use to enjoy music?|Hearing|Smell|Taste|Sight|Deaf people can enjoy music too, by feeling it shake the floor.
@
About how many bones does a grown-up have?|206|12|1,000|50|Babies have more. Some of them join together as you grow.
Where in your body is the smallest bone?|In your ear|In your toe|In your nose|In your thumb|It is called the stirrup, and it is smaller than a grain of rice.
What is the biggest organ of your body?|Your skin|Your heart|Your brain|Your stomach|It keeps the rain out, and the rest of you in.
What do we call the first set of teeth children get?|Milk teeth|Honey teeth|Water teeth|Bread teeth|There are usually twenty of them.
Which part of your eye changes size when it gets dark?|The pupil|The eyebrow|The eyelid|The lashes|It opens wide to let in more light.
What makes you sneeze?|Something tickling inside your nose|Being hungry|Thinking hard|Sitting still|A sneeze is your nose giving itself a good sweep.
What carries oxygen around your body?|Your blood|Your hair|Your bones|Your fingernails|It is the red blood cells that do the carrying.
What are your muscles for?|Moving you|Seeing|Hearing|Growing hair|It takes lots of muscles just to smile.
Why do you get goosebumps?|Tiny muscles pull your hairs up|Your bones shrink a little|Your skin gets too big|You ate your lunch too fast|On a furry animal, that would make the coat fluffier and warmer.
Where does your food go after your stomach?|Into your intestines|Into your lungs|Into your legs|Into your brain|They are long tubes, all folded up. In a grown-up they are several metres long.
@
Which is the longest bone in your body?|The thigh bone|The shin bone|A rib|The backbone|It is called the femur. The backbone is not one bone. It is lots of little ones.
What gives your skin and hair their colour?|Melanin|Oxygen|Calcium|Sugar|Everybody has some. Some people have more, and some have less.
What is the proper name for your windpipe?|The trachea|The femur|The retina|The cochlea|Put your hand on the front of your neck, and you can feel the bumpy rings of it.
Which part of your blood fights germs?|White blood cells|Red blood cells|Water|Iron|Some of them remember germs, and are quicker the next time.
What are your fingernails made of?|Keratin|Bone|Teeth|Plastic|Horses' hooves, birds' feathers and rhinos' horns are made with it too.
What is the hardest stuff in your body?|Tooth enamel|Bone|Fingernail|Muscle|It cannot grow back, which is why it needs looking after.
How many chambers does your heart have?|4|2|3|8|The blood goes through your heart twice on every trip round your body.
What helps you to balance?|Little tubes in your ears|The hairs in your eyebrows|The tips of your fingers|The end of your tongue|They have liquid in them. When you spin, it keeps swishing, and that makes you dizzy.
Which vitamin does your skin make in sunshine?|Vitamin D|Vitamin C|Vitamin A|Vitamin Z|It helps to make your bones strong. There is no vitamin Z.
Where are the retinas?|At the back of your eyes|On the front of your knees|On the inside of your ears|Underneath your tongue|The picture on them is upside down. Your brain turns it the right way up.`],
world: ['The World', '#2fa88a', `
What do we call a big area of very salty water?|The sea|A puddle|A lake|A river|Most of the Earth is covered in it.
What do you call frozen water?|Ice|Steam|Fog|Dew|Ice floats, because it is lighter than the same amount of water.
Which season comes after spring?|Summer|Winter|Autumn|Another spring|When it is summer in Europe, it is winter in Australia.
What might you find in a desert?|Lots of sand or rock|Lots of rivers|Lots of ice cream|Lots of lakes|A desert is any place where it hardly ever rains. Some of them are freezing cold.
What do we call a mountain that can throw out hot melted rock?|A volcano|An iceberg|A hill|A cave|The melted rock is called lava when it comes out.
What do you see in the sky when there is sun and rain together?|A rainbow|A snowman|A sandstorm|A tornado|Every raindrop splits the sunlight into colours.
Which of these is a very cold place?|Antarctica|The Sahara|The Amazon rainforest|Hawaii|It is the coldest continent on Earth.
What is a globe?|A round model of the Earth|A kind of hat|A big spoon|A flat map|A flat map always has to stretch or squash something. A globe does not.
Where would you find the most trees?|A forest|A beach|The Moon|A car park|Trees take in carbon dioxide, and give out oxygen.
What do we call land with water all the way round it?|An island|A tunnel|A valley|A bridge|The biggest one in the world is Greenland.
@
Which is the biggest ocean?|The Pacific|The Atlantic|The Indian|The Arctic|It is bigger than all the land in the world put together.
What is the highest mountain above the sea?|Mount Everest|Ben Nevis|Mont Blanc|Kilimanjaro|It is still growing, a few millimetres every year.
How many continents are there, if you count them the usual way?|7|5|10|12|In some countries children learn that there are six, or five.
In which country are the famous pyramids of Giza?|Egypt|Italy|India|Australia|The biggest one was the tallest building in the world for thousands of years.
Which country looks a bit like a boot on the map?|Italy|Spain|Norway|Japan|It looks as if it is kicking the island of Sicily.
What is the capital city of France?|Paris|Rome|London|Berlin|The Eiffel Tower was only meant to stay up for twenty years.
What is the biggest rainforest in the world?|The Amazon|The Black Forest|Sherwood Forest|The Congo|Most of it is in Brazil.
On which continent is Kenya?|Africa|Asia|Europe|South America|Lions, elephants, giraffes and zebras all live there in the wild.
Which line goes round the middle of the Earth?|The Equator|The North Pole|The Finish line|The Horizon|You cannot see it, but you can stand with one foot on each side.
What is the capital city of Japan?|Tokyo|Beijing|Seoul|Bangkok|It is one of the biggest cities in the world.
@
Which is the biggest country in the world?|Russia|Canada|China|The United States|It is so wide that when it is breakfast at one end, it is dinner time at the other.
Which is the smallest country in the world?|Vatican City|Monaco|Malta|Iceland|It is inside the city of Rome, and you can walk round it in about an hour.
What is the capital of Australia?|Canberra|Sydney|Melbourne|Perth|Sydney and Melbourne both wanted to be the capital, so a new city was built.
Which is the largest hot desert in the world?|The Sahara|The Gobi|The Kalahari|The Atacama|It is nearly as big as the whole of the United States or China.
Which country has the city of Istanbul in it?|Turkey|Greece|Egypt|Iran|The city is on two continents at once. One side is in Europe and the other is in Asia.
Which ocean is between Africa and Australia?|The Indian Ocean|The Atlantic Ocean|The Arctic Ocean|The North Sea|It is the third biggest, after the Pacific and the Atlantic.
Where are most of the world's volcanoes and earthquakes?|Around the edge of the Pacific Ocean|All round the North Sea coast|In the middle of the Sahara|All along the River Nile|It is called the Ring of Fire.
What is the longest river in South America?|The Amazon|The Nile|The Mississippi|The Danube|It carries more water than any other river in the world.
Which country has a red maple leaf on its flag?|Canada|Switzerland|Denmark|Japan|Maple syrup is made from the sap of the maple tree.
Which sea is so salty that you float very easily?|The Dead Sea|The Red Sea|The Black Sea|The Yellow Sea|It is so salty that fish cannot live in it.`],
past: ['Long Ago', '#c8842a', `
Which giant reptiles lived long before people?|Dinosaurs|Dragons|Giraffes|Unicorns|Birds are their living relations. So a pigeon is a sort of dinosaur.
Where did kings and queens often live long ago?|In castles|In caravans|On the Moon|In igloos|Castles had thick walls and big fires, and they were still very chilly.
What did knights wear to keep safe?|Armour|Pyjamas|Raincoats|Feathers|A good suit of armour was made to fit, so a knight could run and jump in it.
What did people use for light before electric lamps?|Candles|Torches with batteries|Televisions|Traffic lights|They used oil lamps and gas lamps as well.
What were Egyptian mummies wrapped in?|Strips of cloth|Newspaper|Leaves|Tin foil|The Egyptians made mummies of cats and crocodiles too.
What did people ride before there were cars?|Horses|Motorbikes|Buses|Skateboards|Horses also pulled carts, carriages, ploughs and even buses.
What did people in the Stone Age make tools from?|Stone|Plastic|Steel|Glass|They used bone and wood too, but the stone ones have lasted best.
What did pirates sail in?|Ships|Trains|Balloons|Lorries|Most of them did not have a parrot, sadly.
Which dinosaur had three horns on its face?|Triceratops|Diplodocus|Stegosaurus|Velociraptor|Its name means three-horned face.
How do we find out about dinosaurs?|From their fossils|From their diaries|From photographs|From their phones|A fossil can be a bone, a footprint, or even a very old poo.
@
Which people wore togas and built long straight roads?|The Romans|The Vikings|The Aztecs|The Victorians|Some of their roads are still used, with cars on top.
Where did the Vikings come from?|Scandinavia|China|Egypt|Mexico|That is Norway, Sweden and Denmark. Their helmets did not have horns.
What was the job of a Roman gladiator?|To fight in front of a crowd|To bake bread for the army|To build roads and bridges|To look after the emperor's cat|Lots of them became famous, like footballers.
What kind of writing did the ancient Egyptians use on their walls?|Hieroglyphs|Emojis|Runes|The alphabet we use|Hieroglyphs are little pictures that stand for sounds and words.
What was the Titanic?|A ship|A train|A castle|An aeroplane|It sank in 1912, on its very first voyage.
Which dinosaur had plates standing up along its back?|Stegosaurus|Triceratops|Tyrannosaurus rex|Brachiosaurus|Its brain was very small for such a big animal.
Which very long wall was built to protect China?|The Great Wall|Hadrian's Wall|The Berlin Wall|The Garden Wall|It was built in pieces over many hundreds of years.
Where did the first Olympic Games take place?|Greece|Italy|France|Egypt|At first there was only one event. It was a running race.
Who made the first aeroplane flight with an engine that they could steer?|The Wright brothers|The Brothers Grimm|Amelia Earhart|Leonardo da Vinci|The first flight, in 1903, lasted only twelve seconds.
What did Stone Age people often paint on cave walls?|Animals|Cars|Robots|Rockets|They painted horses, bison and deer. They left prints of their hands, too.
@
Who was Tutankhamun?|A pharaoh of Egypt|A Roman general|A Viking explorer|A Greek poet|He became king when he was about nine years old.
Which volcano buried the Roman town of Pompeii?|Vesuvius|Etna|Krakatoa|Fuji|The ash covered it so well that we can still walk down its streets.
Who painted the Mona Lisa?|Leonardo da Vinci|Vincent van Gogh|Pablo Picasso|Claude Monet|He also drew plans for flying machines, about 500 years ago.
What did Johannes Gutenberg build in Europe in about 1450?|A printing press|A telescope|A steam engine|A clock|Before that, most books in Europe had to be copied out by hand.
Which came first?|Stegosaurus|Tyrannosaurus rex|Mammoths|People|Stegosaurus was already a fossil when T. rex was alive.
Who won two Nobel Prizes for her work in science?|Marie Curie|Florence Nightingale|Rosa Parks|Cleopatra|One was for physics, and the other was for chemistry.
Which people built the city of Machu Picchu, high in the mountains?|The Incas|The Romans|The Egyptians|The Vikings|It is in Peru. The stones fit so well that they needed no cement.
What did Rosa Parks refuse to do in 1955?|Give up her seat on a bus|Pay for her train ticket|Go to a birthday party|Sail across the ocean|Black people were treated unfairly by law where she lived. Her brave no helped to change that.
What was the Rosetta Stone useful for?|Learning to read hieroglyphs|Grinding flour for bread|Finding buried gold|Telling the time by the Sun|It says the same thing in three kinds of writing.
What did the Romans call their warm houses' underfloor heating?|A hypocaust|An aqueduct|A forum|A mosaic|Hot air from a fire flowed underneath the floor.`],
science: ['How Things Work', '#3a9ae0', `
What do plants need to grow?|Light and water|Chocolate and milk|Music and paint|Shoes and socks|They use sunlight to make their own food.
What happens to ice when it gets warm?|It melts|It gets harder|It turns blue|It gets bigger and bigger|Then if you make it very hot, it turns into steam.
Which of these will a magnet pick up?|An iron nail|A plastic cup|A wooden spoon|A paper bag|Magnets pull iron and steel, but not most other metals.
What do you get if you mix blue and yellow paint?|Green|Orange|Purple|Pink|Red and yellow make orange. Red and blue make purple.
Which of these floats in water?|A cork|A stone|A coin|A key|A huge steel ship floats too, because it is full of air.
What do we use to look at things that are far away?|A telescope|A microscope|A stethoscope|A mirror|A microscope is for things that are very, very small.
What does a thermometer tell you?|How hot or cold it is|What time it is|How heavy it is|How far it is|People can feel cold in a warm room, but a thermometer never changes its mind.
What makes a shadow?|Something blocking the light|Something wet|Something loud|Something hot|Shadows are longest early in the morning and late in the day.
What do you need to make a torch work?|A battery|Petrol|A match|Wind|The battery pushes electricity through the lamp.
Which of these is a gas?|Air|Water|Wood|Honey|You cannot see it, but you can feel it when the wind blows.
@
At what temperature does fresh water freeze?|0 degrees Celsius|10 degrees Celsius|50 degrees Celsius|100 degrees Celsius|That is 32 degrees Fahrenheit. Salty water has to be colder.
Which of these is the fastest?|Light|Sound|A racing car|A rocket|That is why you see lightning before you hear the thunder.
What do we call water when it turns into a gas?|Water vapour|Ice|Dew|Frost|There is some in the air all around you, right now.
What force slows down a sledge on rough ground?|Friction|Magnetism|Electricity|Echo|Snow is slippery, so there is less of it.
What do we call animals and plants that lived long ago and turned to stone?|Fossils|Minerals|Crystals|Statues|Plants can become fossils, too.
Which of these is a simple machine?|A lever|A leaf|A cloud|A pebble|A see-saw is a lever. So is a spoon, when you use it to open a tin.
Which part of a plant drinks up water?|The roots|The petals|The seeds|The fruit|They hold the plant in the ground, as well.
What is an echo?|Sound bouncing back|A kind of light|Two people talking|A whisper|Bats use echoes to find their way in the dark.
What gas do we need to breathe in to live?|Oxygen|Helium|Carbon dioxide|Steam|About one fifth of the air is oxygen.
What does a wind turbine make?|Electricity|Wind|Rain|Clouds|The wind turns the blades, and the blades turn a generator.
@
What is the centre of an atom called?|The nucleus|The kernel|The pip|The orbit|Everything you can touch is made of atoms. Even you.
What is H2O?|Water|Salt|Air|Sugar|It means two bits of hydrogen joined to one bit of oxygen.
Which gas makes a party balloon float up?|Helium|Oxygen|Carbon dioxide|Nitrogen|It is lighter than air. There is a lot of it in the Sun, too.
What do we call the way plants make food from sunlight?|Photosynthesis|Digestion|Evaporation|Hibernation|It is why leaves are green. The green stuff is called chlorophyll.
Which is the hardest natural thing used to cut other stones?|Diamond|Gold|Chalk|Marble|Diamonds are made of carbon, and so is most of the lead in your pencil.
What did Isaac Newton work out a lot about?|Gravity|Dinosaurs|Bacteria|Volcanoes|People say he was thinking about a falling apple.
What do you call an animal or plant that has completely died out?|Extinct|Endangered|Nocturnal|Ancient|The dodo is one. Endangered means there are still a few left.
What are the tiny building blocks of all living things?|Cells|Bricks|Crystals|Seeds|You are made of trillions of them.
Which colour is at the top of a rainbow, on the outside?|Red|Violet|Green|Blue|In a double rainbow, the second one has its colours the other way round.
What does a seismometer measure?|Shaking of the ground|How much rain has fallen|How bright the Sun is|How loud a noise is|Scientists use them to study earthquakes.`],
green: ['Food and Plants', '#6aae2a', `
Which of these grows under the ground?|A carrot|An apple|A strawberry|A pea|The carrot is the root of the plant.
What is bread mostly made from?|Flour|Sand|Eggs|Cheese|Flour is usually made from wheat, ground up small.
Where does cow's milk come from?|A cow|A tree|A river|A factory|Butter, cheese and yoghurt can all be made from it.
What does a seed grow into?|A plant|A stone|An egg|A worm|Some seeds are as small as dust. The biggest is as heavy as a child of four.
Which fruit is long, curved and yellow?|A banana|A plum|A cherry|A grape|Bananas grow pointing up.
What do bees make that we can eat?|Honey|Jam|Butter|Sugar|A bee makes only a tiny bit of honey in its whole life.
What do we call a baby plant?|A seedling|A puppy|A duckling|A pebble|It has very small leaves to start with.
Which part of a tree is covered in bark?|The trunk|The leaves|The flowers|The fruit|The bark keeps the tree safe, rather like your skin.
What are chips made from?|Potatoes|Apples|Rice|Carrots|Potatoes first grew in South America.
What are raisins before they are dried?|Grapes|Cherries|Beans|Olives|They get wrinkly because the water has gone out of them.
@
Which of these is really a fruit, because it has seeds inside?|A tomato|A potato|A carrot|Spinach|So are cucumbers, peppers and pumpkins.
What is chocolate made from?|Cocoa beans|Coffee beans|Coconuts|Brown sugar|They grow inside big pods on a tree.
What do we call trees that lose their leaves in winter?|Deciduous|Evergreen|Coniferous|Prehistoric|Trees that stay green all year are called evergreen.
What does an oak tree grow from?|An acorn|A conker|A pine cone|A berry|Squirrels bury them, forget some, and plant new trees by mistake.
What is tofu made from?|Soya beans|Milk|Potatoes|Eggs|People in China have been making it for more than a thousand years.
Which plant can live in the desert because it stores water?|A cactus|A daffodil|A fern|A water lily|Its prickles are really a kind of leaf.
What do we call the powder inside flowers that bees carry about?|Pollen|Pepper|Dust|Flour|It helps plants to make seeds.
Which country does sushi come from?|Japan|Mexico|Italy|Kenya|The word is about the rice, not the fish.
What does a Venus flytrap eat?|Insects|Cheese|Grass|Pebbles|It shuts when something touches the tiny hairs inside it.
What makes bread dough puff up?|Yeast|Salt|Water|Butter|Yeast is alive. It makes tiny bubbles of gas.
@
What sort of plant is bamboo?|A grass|A tree|A fern|A moss|Some kinds can grow nearly a metre in one day.
Which spice comes from the middle of a crocus flower?|Saffron|Cinnamon|Pepper|Ginger|It has to be picked by hand, which is why it costs so much.
What is a mushroom?|A fungus|A plant|An animal|A root|Fungi are more closely related to animals than to plants.
What kind of tree makes conkers?|The horse chestnut|The oak|The pine|The willow|Conkers are not for eating. They would make you poorly.
How can you tell how old a cut tree is?|Count the rings|Count the leaves|Weigh it|Smell it|There is usually one ring for each year. A wide ring means it was a good year.
What is cinnamon?|The bark of a tree|A seed|A flower|A kind of nut|It curls up into little rolls when it is dried.
Which of these is a berry, to a plant scientist?|A banana|A strawberry|A raspberry|A blackberry|Funny, but true. Strawberries are not berries at all.
What are the tallest living trees?|Coast redwoods|Oaks|Palm trees|Apple trees|The tallest is taller than a 30-storey building.
Where do vanilla pods come from?|An orchid|A cow|A cactus|A seaweed|The flowers often have to be pollinated by hand.
Which plant is linen made from?|Flax|Cotton|Bamboo|Wheat|Flax has pretty blue flowers.`],
words: ['Words and Numbers', '#b04ad0', `
How many sides does a triangle have?|3|4|5|6|A triangle is very hard to push out of shape. That is why you see so many in bridges.
What comes next: 2, 4, 6, 8…?|10|9|12|11|Those are the even numbers.
Which word rhymes with cat?|Hat|Cup|Dog|Cot|So do bat, mat and splat.
How many days are there in a week?|7|5|10|12|Several of the days are named after old gods. Thursday is Thor's day.
What is the opposite of up?|Down|Left|Big|Over|Words that are opposites are called antonyms.
How many letters are in the English alphabet?|26|24|30|20|The Hawaiian alphabet has only 13.
What is half of ten?|5|2|4|6|Hold up both hands, then put one of them away.
Which shape is perfectly round?|A circle|A square|A star|A triangle|Of all shapes with the same edge, a circle has the most room inside.
How many months are in a year?|12|10|7|24|Seven of them have 31 days.
Which of these numbers is the biggest?|100|99|19|90|There is no biggest number of all. You can always add one more.
@
How many is a dozen?|12|10|20|6|A baker's dozen is 13.
How many sides does a hexagon have?|6|5|8|7|Bees make their honeycomb out of hexagons.
What do we call a word that sounds like a noise, such as buzz or splat?|Onomatopoeia|A rhyme|A riddle|A verb|It is a very long word for a very short noise.
What is 9 times 9?|81|99|72|90|The digits add up to nine. Try it with 18, 27 and 36.
How many minutes are there in an hour?|60|100|50|24|We count in sixties because people in ancient Babylon did.
What is a word that means the same as another word?|A synonym|An antonym|A pronoun|A comma|Big and large are synonyms.
Which of these reads the same backwards?|Level|Table|Rabbit|Orange|A word like that is called a palindrome. Try noon, kayak and racecar.
What is the only even prime number?|2|4|6|8|A prime number can only be divided by one and itself.
How many zeros are there in a million?|6|5|7|10|Counting to a million out loud would take you weeks.
What do we call a book of words and their meanings?|A dictionary|An atlas|A menu|A diary|An atlas is a book of maps.
@
What is the next number: 1, 1, 2, 3, 5, 8…?|13|11|10|16|Add the last two together to get the next. You can find these numbers in sunflowers and pine cones.
What do we call a shape with ten sides?|A decagon|An octagon|A pentagon|A hexagon|Deca means ten.
What do the angles in a flat triangle always add up to?|180 degrees|90 degrees|360 degrees|100 degrees|Tear off the three corners, put them together, and they make a straight line.
What is the Roman number for 50?|L|C|X|V|C is a hundred, X is ten, and V is five.
Which language did the word kindergarten come from?|German|French|Spanish|Latin|It means children's garden.
What is the square root of 64?|8|6|32|7|Because 8 times 8 is 64. A chessboard has 64 squares.
How many faces does a cube have?|6|4|8|12|It has 8 corners and 12 edges.
What is the number pi, to two decimal places?|3.14|2.72|4.13|1.41|It is how many times a circle's width goes round its edge. The digits never end.
Which of these is a pronoun?|They|Run|Green|Quickly|It stands in for a name, so that we need not keep saying it.
What is a haiku?|A short poem|A kind of dance|A long story|A sort of hat|It comes from Japan. In English it often has 17 syllables.`],
};
const parseLevels = (id, text) => text.split('\n@\n').map((b) => b.trim().split('\n').map((l) => { const [q, right, a, c, d, fact] = l.split('|'); return { q, right, wrong: [a, c, d], fact, topic: id }; }));
export const TOPICS = Object.fromEntries(Object.entries(T).map(([id, [name, colour, text]]) => {
  const batches = [text, MORE1[id], MORE2[id], MORE3[id], MORE4[id], MORE5[id]].filter(Boolean).map((src) => parseLevels(id, src));
  const levels = [0, 1, 2].map((lv) => batches.flatMap((b) => b[lv] ?? []));
  return [id, { id, name, colour, levels }];
}));
// Sound round: a recording, what it is, and what it is not.
export const SOUNDS = `owl|An owl|A wolf|A cow|A bell|Not every owl says hoo. A barn owl screeches.
frog|A frog|A duck|A pig|A door|It is usually the males who sing, to say: come and look at my pond.
cat|A cat|A baby bear|A bird|A sheep|Grown-up cats hardly ever miaow at each other. They do it to talk to people.
dog|A dog|A seal|A fox|A goose|A dog can hear sounds that are much too high for you.
cow|A cow|A horse|A lion|A trumpet|Cows have best friends, and like to stand next to them.
elephant|An elephant|A trumpet|A whale|A pig|Elephants can make rumbles so low that people cannot hear them.
bee|A bee|A cat purring|A saw|A kettle|The buzz is the sound of its wings.
dolphin|A dolphin|A squeaky door|A mouse|A parrot|Each dolphin has a whistle of its own, rather like a name.
duck|A duck|A goose|A frog|A sheep|A duck's quack does echo, whatever anybody tells you.
horse|A horse|A cow|A camel|A donkey|Horses can sleep standing up.
sheep|A sheep|A cow|A horse|A seal|Sheep can remember lots of other sheep's faces.
whale|A whale|A wolf|A ghost|A violin|Some whale songs can be heard under the water from very far away.
rain|Rain|Applause|Frying|Wind|The smell after rain on dry ground has a name. It is petrichor.
waves|Waves on a beach|A motorway|Snoring|A waterfall|Most waves are made by the wind blowing on the sea.
crickets|Crickets|Birds|Bells|Frogs|Crickets make the sound by rubbing their wings together.
fire|A crackling fire|Rain|Crisps|Footsteps|The pops are tiny pockets of steam in the wood.
train-toot|A steam train|A ship's cat|A kettle|A flute|The whistle is blown by steam, not by breath.
drum-roll|A drum|A piano|A guitar|A bell|A drum roll is lots of little taps, so close together that they blur.
bird|A songbird|A whistle|A mouse|A cricket|Some songbirds learn their songs by listening to their parents, just like babies learning to talk.
bell-bike|A bicycle bell|A school bell|A doorbell|A triangle|The bicycle bell was invented in 1877 by John Richard Dedicoat.
clock|A ticking clock|Raindrops|Tap dancing|A woodpecker|Old grandfather clocks use a swinging weight called a pendulum to keep steady time.
wind|The wind|Ocean waves|A vacuum cleaner|A distant train|Wind is simply air rushing from high-pressure places towards lower-pressure places.
bubbles|Bubbles underwater|Popcorn popping|Rain on a roof|A frog|Every bubble rises because the air trapped inside it is much lighter than the water around it.
splash|A splash in water|Paper tearing|Clapping|Thunder|When a stone hits a pond, it pushes water outwards in neat spreading circles.
camera|A camera shutter|A light switch|Scissors|A stapler|Traditional cameras snap a tiny curtain open and shut for a fraction of a second to let light in.
snip|Scissors snipping|A woodpecker|A stapler|Teeth chattering|Scissors are actually two little levers joined together at a middle pin!
zip|A zip fastening|A bee buzzing|A saw|A comb|A zip interlocks dozens of tiny metal or plastic teeth one after another.
page|Turning a page|Wind in leaves|Sweeping a floor|Ripping cloth|Paper is mostly made from tiny wood fibres pressed flat together.
knock|Knocking on a wooden door|Horses trotting|A drum|A hammer on metal|Hollow wooden doors act like guitar bodies and make a knock sound louder.
door|A creaky wooden door|A violin|A cat|A dolphin|A squeaky hinge happens when two dry bits of metal rub and stick together very fast.
dice|Rolling dice|Rain on a window|Marbles in a jar|Typing|Opposite sides of a standard six-sided die always add up to seven.
shuffle|Shuffling playing cards|A bird flapping|Rain|A zip|A standard pack of playing cards has 52 cards — the same as the number of weeks in a year!
applause|People clapping|Rain on leaves|Frying chips|Fireworks|In a big hall, clapping hands can accidentally fall into the exact same rhythm together.
giggle|Someone giggling|A bird chirping|A puppy yapping|Bubbles|Humans are not the only animals that laugh — chimpanzees and even rats make playful laugh sounds!
pencil|A pencil writing on paper|A mouse nibbling|Sandpaper|Leaves rustling|The dark mark from a pencil is graphite, which is soft layers of pure carbon sliding onto the page.
water-flush|Water flushing down a pipe|A waterfall|Wind|A washing machine|Swirling water makes a little funnel shape called a vortex as it drains away.`.split('\n').map((l) => { const [snd, right, a, b, c, fact] = l.split('|'); return { q: 'What is making this sound?', snd, right, wrong: [a, b, c], fact, topic: 'sound' }; });
