<img src="assets/icon.svg" width="64" height="64" alt="">

# Blanket Fort

A whole little internet, just for kids, that works with no internet at all. Games, stories, science, drawing, music, maps, a newspaper, notes to your brother in the next room. No ads, no accounts, no strangers, no tracking inside.

**[blanketfort.online](https://blanketfort.online)**

![A tent on a patchwork hill under the northern lights](docs/pictures/fort.png)

| | |
| --- | --- |
| ![A home page drawn as a fairground at night](docs/pictures/home.jpg) | ![A neon arcade with five cabinets](docs/pictures/arcade.jpg) |
| ![A dressing-up stage](docs/pictures/dress.jpg) | ![Machines with their lids off](docs/pictures/works.jpg) |
| ![A shaggy monster in a barber's chair](docs/pictures/salon.jpg) | ![A dragon egg in a crystal cave](docs/pictures/dragon.jpg) |

## What is inside

194 places in five wings, and every one moves, sings or falls over when you poke it.

- **Wander** (31): a globe of 707 places, a submarine of 126 sea creatures, a coral reef to dive, tide pools, an Arctic glacier trek, the real night sky with all 88 constellations, an aurora observatory, 36 worlds to jump on, a rocket yard, 30 moon landing sites, a balloon that goes where the wind goes, a quiet safari of 108 animals, a savanna express train, a desert oasis, an echoing cave, a treasure map, a mountain railway, a river canoe journey, a train through 84 stops in time, 18 ancient wonders, an ant town, a glasshouse, a garden that grows while you sleep, cloud spotting, a fossil museum, a coastal lighthouse, a bird hide, an aurora camp, hello in 130 languages
- **Wonder** (42): a rabbit hole of 1,765 short articles, a story nook with 36 books, 84 bedtime stories and 36 choose-your-own adventures, a 1,764-question quiz with a bunny in a bow tie, a microscope, a body with layers, a five senses lab, a plant doctor clinic, 42 machines with the lid off, bubbles, magnets, a magnet maze lab, circuits, bridges, light, lenses and mirrors, rocks, geodes and a crystal growing lab, sound, a volcano lab, kitchen chemistry, gears and levers, a sky weather balloon, a zero-gravity space station, number patterns, compass orienteering, animal tracks, 51 kinds of sum with a frog, a corner shop, pizza fractions, 72 coding trails with a turtle, a block-coding garden, 30 secret codes
- **Play** (62): an arcade of 90 machines across fifteen rooms, 54 holes of pillow golf, 18 holes of cosmic moon golf, 24 bathtub boat races, paper boat regattas, soapbox derby, bobsled runs, snowy ski jumps, fairground balloon pop, firefly meadows, scooter post, bath submarine rescue, cushion catapult, kites, paper aeroplanes, treehouse zip-lines, lantern parades, fishing, penguin bowling, 42 kinds of puzzle, 24 board games, a hedge maze, 48 biscuit mysteries, dominoes, a train set, a teddy hospital, a toy repair shop, a monster salon, an ice cream van, a bakery express train, an airport, a muddy farm, a baby dino nursery, a lighthouse keeper shift, a campfire cookout, a cat café, a dog park, a flower shop, a cosy bookshop, a floating magic library, a flea circus, a treehouse architect, a dragon to raise, 57 rescue calls
- **Make** (36): paint, 84 drawing lessons, comics, a Sunday funnies press, flipbooks, stop motion, 120 puppets and nine shows, songs, a beat box, a 75-tune floor piano, a punched-paper music box shop, a wind chime workshop, pixel pictures, potato prints, pop-up cards, vintage postcards, patchwork quilts, pottery wheel, stained glass windows, ceramic mosaic tiles, kaleidoscope studio, snowglobe maker, glass jar worlds, toy robot factory, beads, badges, monsters, 24 pinball tables, a little town, a den of your own, a fish tank, 63 origami folds, an origami zoo studio, 42 tactile toys, your own home page
- **Together** (23): a string phone for notes, a quilt everybody sews, 39 sofa games for four, a living room band for four, a family trivia game show, a silly charades hat, pass-the-torch campfire stories, pass-the-notebook chain stories, a house treasure-hunt maker, a helper quest board, a blanket picnic planner, a family tree, a time capsule, a kindness jar, pretend Blanket Fort Radio, starlight wind-down, a starlight lullaby mixer, 69 hand shadows, family films, 100 recipes, 301 things to go and do away from the screen, a daily newspaper, a quiet corner with 27 calming rooms

There is also a dust bunny hiding in every place, a yarn map of where you have been, a backpack for everything you make, and lights that go down gently at bedtime.

## Three ways to have one

**On the website.** Open [blanketfort.online](https://blanketfort.online) and go in. Everything a child makes is saved in that browser, on that device. Press *Keep the whole fort* once (about 30 MB, music and all) and it works with no connection from then on. Clearing the browser's site data empties the fort, so the Grown-ups page can save a copy of everything to a file. The website counts visits anonymously, without cookies.

**As an app.** For Mac, Windows and Linux. The first downloads are on their way to [Releases](https://github.com/nearbycoder/blanket-fort/releases). There is no address bar and no search engine, and the app refuses every request that would leave the computer.

**For the whole house.** See below.

## A fort for the whole house

Run it on one computer or a Raspberry Pi, and every tablet and laptop at home can come in. This is the edition where children can send each other notes, play board games across two screens and sew the same quilt.

You need [Node](https://nodejs.org) 22.15 or newer. There is nothing else to install.

```
git clone https://github.com/nearbycoder/blanket-fort
cd blanket-fort
npm start
```

It prints the address to open on your other devices. With Docker, use `docker compose up -d` instead.

**On a Raspberry Pi** (64-bit Raspberry Pi OS), this sets it up to start with the Pi, at `http://fort.local`:

```
sudo bash scripts/pi-setup.sh
```

The Pi can then be unplugged from the internet for good.

**Bringing your own things.** Put files in `data/shelf`, or point `FORT_SHELVES` at a USB stick:

| Folder | What goes there |
| --- | --- |
| `photos`, `videos`, `music` | Family pictures and films, for Home Movies |
| `library` | `.zim` books from the [Kiwix library](https://library.kiwix.org), such as Vikidia or Wikipedia |
| `games` | Any game that runs from a web page, one folder each |

| Setting | Normally | |
| --- | --- | --- |
| `FORT_PORT`, `FORT_CONTENT_PORT` | 4300, 4301 | The second one keeps library books and games apart from the fort |
| `FORT_DATA` | `./data` | Everything the children make |
| `FORT_SHELVES` | | More shelf folders, with `:` between them (`;` on Windows) |

Forgot the PIN? Run `node server/index.mjs --forget-pin` on that computer.

> Keep this edition on your home network. It has no HTTPS and trusts the people in the house.

## For grown-ups

The Grown-ups page has bedtimes, minutes a day, which places are open to which child, every note that has been sent, and copies of everything. On the website and in the app it is open until you choose a PIN.

On the website, a PIN is a bolt on a blanket fort. It stops small children, not someone who knows how to open the browser's tools.

## Work on it

```
npm run dev          the whole-house edition, restarting as you edit
npm test             all the tests
npm run preview:web  build the website and open it on port 4500
cd app && npm ci && npm start    the desktop app
```

It is plain JavaScript, HTML and CSS with no build step and no packages, apart from Electron for the app. [Adding a place](docs/adding-a-place.md) takes one folder. [Publishing](docs/publishing.md) covers the domain and releases, and [Signing](docs/signing.md) covers certificates.

## What has been tried

The whole-house edition, the website and the Linux app have been run and checked in Chrome on Linux. The Mac and Windows apps are built by GitHub Actions from the same code and **have not been run on real machines yet**. Neither the Raspberry Pi script nor the Docker setup has been tried. If you try one, please say how it went.

## Licence

Code, drawings and writing are [MIT](LICENSE). Fonts, maps, stars, books and music are listed in [CREDITS.md](CREDITS.md). Blanket Fort is its own project, inspired by the idea of small offline internets for children. It is not connected to KidNet.

Created in [T3 Code](https://t3.codes).
