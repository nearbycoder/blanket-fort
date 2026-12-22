# Adding a place to the fort

Every little website is one folder in `web/sites/`. Make a folder, restart the fort, and it is on the home page, in search, on the map and in the tunnel.

```
web/sites/bubble-lab/
  site.json     what it is called and where it goes
  icon.svg      64 by 64, with xmlns
  index.html    copy one from another site
  site.js       yours
```

`site.json`:

```json
{ "name": "Bubble Lab", "wing": "wonder", "order": 18, "blurb": "One friendly sentence.", "patch": "#3f9fdc",
  "words": ["search", "words"], "links": ["toy-box"], "song": "wonder", "air": "underwater",
  "bunny": { "name": "Fizz", "fluff": "#bfe6ff", "ears": "one", "wears": "goggles", "about": "Pops in. Pops out." } }
```

`wing` is `wander`, `wonder`, `play`, `make` or `together`. Leave `song` out to use the wing's music, or set it to `null` for quiet.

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

House rules:

- **No outside requests.** No CDNs, fonts, analytics or links out. `npm test` checks this.
- **No inline scripts.** Styles in the page are fine.
- **Make it move, kindly.** Check `calm` (it is true when someone has asked for less motion).
- **Nothing sticky.** No streaks, no countdown to come back, no ads, no guilt.
- **Big buttons, plain words.** It should work with a finger, with a mouse and at 390 pixels wide.
