# Adding a place to the fort

Every little website is one folder in `web/sites/`. Make a folder, restart the fort, and it is on the home page, in search, on the map and in the tunnel.

```
web/sites/bubble-lab/
  site.json     what it is called and where it goes
  icon.svg      64 by 64, with xmlns
  index.html    copy one from another site
  site.js       yours (big lists of words or drawings can have their own .js next to it)
```

`site.json`:

```json
{ "name": "Bubble Lab", "wing": "wonder", "order": 18, "blurb": "One friendly sentence.", "patch": "#3f9fdc",
  "words": ["search", "words"], "links": ["toy-box"], "song": "wonder", "air": "underwater",
  "makes": { "bubble": ["Bubble", "a bubble"] },
  "bunny": { "name": "Fizz", "fluff": "#bfe6ff", "ears": "one", "wears": "goggles", "about": "Pops in. Pops out." } }
```

- `wing` is `wander`, `wonder`, `play`, `make` or `together`. `order` sorts within the wing and may be a decimal.
- `song` is `fort wander wonder play make together arcade puzzle race space deep dino story` or `goodnight`. (`party` is only a six second fanfare, so never use it here. For the sound of the sea and so on, use `air`.) Leave it out to use the wing's music, or set it to `null` for quiet.
- `air` is a quiet background sound: `waves rain fire crickets wind underwater clock`. Leave it out for none.
- `makes` is only for places that use `keep('bubble', …)`. Each kind has a name and how a newspaper would say it. A kind is lower case letters and belongs to one place.
- `bunny` is the dust bunny that hides there. `ears` is `up flop one short`. `wears` is `goggles scarf bow hat glasses star leaf crown`, or leave it out.

A page needs very little:

```js
import { h, $, ready, save, sound, button } from '/shared/fort.js';
import { sfx } from '/shared/sounds.js';
await ready;
let n = await save.get('pops', 0);
const count = h('p', `${n} popped`);
$('#main').append(h('h1', 'Bubble Lab'), count, button('Pop!', () => { sfx('bubble'); save.set('pops', ++n); count.textContent = `${n} popped`; }));
```

The same page works on the website, in the app and on a home server. `save`, `keep`, `score` and `api` find the right place to store things.

## The toolkit

From `/shared/fort.js`:

| | |
| --- | --- |
| `h(tag, props, ...kids)` | Makes an element. `onclick`, `style` (a string), `svg` (our own drawing as a string) and any attribute. `null` and `false` kids are skipped. `$` and `$$` find elements. |
| `button(label, fn, props)` `iconButton(icon, label, fn)` | Cushiony buttons. `{ class: 'btn soft' }` is the quieter one, `btn big` the loud one. |
| `modal(title, ...body)` `sure(title, text, yes, no)` `toast(text)` `oops(error)` | Boxes and messages. `await sure(…)` gives true or false. |
| `save.get(key, otherwise)` `save.set(key, value)` | Remembers small things for this child in this place. |
| `keep(kind, { data, thumb, id, title, shared })` `open(kind)` | Puts something they made in the backpack, or lets them pick one. The backpack opens it again at `#open/<id>`: read it with `api('made/' + id)`, which has `.data`. `thumb` is a small image data URL (about 220 pixels wide, webp). |
| `score(game, n)` | Keeps a best score for the family. |
| `stage(parent, draw, { resize })` | A full canvas that calls `draw(ctx, w, h, dt)` in CSS pixels. |
| `drag(el, { down, move, up })` | Finger or mouse, with x and y inside the element. |
| `keys` `pad(parent, left, right)` | Held keys (`left right up down jump go`) and thumb buttons that press the same ones. A `press` event fires on `window` for each new press, with the name in `e.detail`. |
| `sound.good() bad() tick() pop() win() chime(n)` `party(x, y)` | The common sounds, and buttons and stars bursting out. `sound.win()` does both. |
| `say(text)` `sayButton(() => text)` | Reads out loud, if the device can. |
| `rnd(a, b) pick(list) shuffle(list) clamp(v, a, b) dayNumber() calm` | Small helpers. `calm` is true when someone has asked for less motion. |

From `/shared/sounds.js`: `sfx(name, { vol, rate, at, pan })` returns `{ stop() }`. The names are the ones in `web/shared/band/sfx.js` and `takes.js`; a test checks them. `ambience(name)` changes the air.

From `/shared/scenery.js`: `backdrop({ from, to, shapes, colours })` for a living background behind an ordinary page, `sparks()` for bursts, floating words and shakes on a canvas, `titleCard(view, { name, how, game, play })` for a start card with the family's best scores, `picture(svg)` and `stamp(ctx, img, x, y, size, { rot, sx, sy })` for drawing our SVGs on a canvas, and `shape(ctx, kind, r)`.

From `/shared/art.js`: `bunny({ fluff, ears, wears })` draws a dust bunny. The child's own is in `(await ready).bunny`.

Useful classes from `fort.css`: `.wrap` (a centred page), `.full` (everything under the bar), `.sheet` (a white card), `.row`, `.field`, `.check`, `.hud`, `.quilt`. A page sets its colours with `body { --page; --text; --act; --on-act }`.

`replaceChildren()` and `append()` do not skip `false` the way `h()` does. Use `el.replaceChildren(...[a, maybe && b].filter(Boolean))`.

## House rules

- **No outside requests.** No CDNs, fonts, analytics or links out. `npm test` checks this.
- **No inline scripts.** Styles in the page are fine.
- **Make it move, kindly.** Check `calm`.
- **Nothing sticky.** No streaks, no countdown to come back, no ads, no guilt.
- **Big buttons, plain words.** It should work with a finger, with a mouse and at 390 pixels wide.
