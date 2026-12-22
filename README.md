<img src="assets/icon.svg" width="64" height="64" alt="">

# Blanket Fort

A whole little internet, just for kids, that works with no internet at all. Games, stories, science, drawing, music, maps, a newspaper, notes to your brother in the next room. No ads, no accounts, no strangers, no tracking.

**[blanketfort.online](https://blanketfort.online)**

![A tent on a patchwork hill under the northern lights](docs/pictures/fort.png)

| | |
| --- | --- |
| ![A home page drawn as a fairground at night](docs/pictures/home.jpg) | ![A neon arcade with five cabinets](docs/pictures/arcade.jpg) |
| ![A dressing-up stage](docs/pictures/dress.jpg) | ![Machines with their lids off](docs/pictures/works.jpg) |

## What is inside

57 places in five wings, and every one moves, sings or falls over when you poke it.

- **Wander:** a globe, a submarine dive, a sky map, the planets, a train through time, a garden that grows while you sleep, hello in 18 languages, a rabbit hole of 238 short articles, a daily newspaper
- **Wonder:** a microscope, a body with layers, a dinosaur dig, machines with the lid off, a weather machine, marble runs, sums with a frog, coding with a turtle, secret codes, a shop full of clocks
- **Play:** an arcade with eighteen cabinets, a bunny bakery, golf on a very big bed, a puzzle drawer, a platform game, a sledge you draw the hill for, board games, a typing game, dominoes to knock over, a train set, a hedge maze, a potion pot, magic tricks to learn, spot the difference
- **Make:** paint, comics, flipbooks, puppet shows, songs, dressing up, pixel pictures, a little town, a den of your own, a fish tank, paper folding, drawing lessons, your own home page
- **Together:** a string phone for notes, a quilt everybody sews, family photos and films, 36 things to go and do away from the screen, 12 recipes, a quiet corner for big feelings

There is also a dust bunny hiding in every place, a yarn map of where you have been, a backpack for everything you make, and lights that go down gently at bedtime.

## Three ways to have one

**On the website.** Open [blanketfort.online](https://blanketfort.online) and go in. Everything a child makes is saved in that browser, on that device. Press *Keep it offline* once and it works with no connection from then on. Clearing the browser's site data empties the fort, so the Grown-ups page can save a copy of everything to a file.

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
