// Six more ready-made puppet shows (3 -> 9), extra talk lines, and extra stage effects
export const makeShow = (scene, puppets, f) => {
  const tape = [], at = puppets.map((q) => [q[2], q[3]]);
  f({
    say: (t, i, say) => tape.push({ t, p: i, say }),
    go: (a, b, i, x, y) => {
      const [X, Y] = at[i], n = Math.max(1, Math.round((b - a) * 12));
      for (let k = 1; k <= n; k++) {
        const u = k / n, z = u * u * (3 - 2 * u);
        tape.push({
          t: +(a + (b - a) * u).toFixed(2),
          p: i,
          x: +(X + (x - X) * z).toFixed(3),
          y: +(Y + (y - Y) * z - Math.abs(Math.sin(u * Math.PI * Math.ceil((b - a) * 2))) * .03).toFixed(3),
        });
      }
      at[i] = [x, y];
    },
    zap: (t, z) => tape.push({ t, zap: z }),
    turn: (t, i, k) => tape.push({ t, p: i, f: k }),
    scene: (t, k) => tape.push({ t, scene: k }),
  });
  tape.sort((a, b) => a.t - b.t);
  return { scene, puppets: puppets.map(([t, id, x, y, s]) => ({ t, id, x, y, s })), tape, length: tape.at(-1).t + 3 };
};

export const LINES3 = [
  'Ta-da!', 'Wait for me!', 'Oopsie daisy!', 'Time for cake!', 'To the rescue!', 'Hooray!',
  'Abracadabra!', 'Where did it go?', 'Let us dance!', 'That is silly!', 'Watch this!', 'Goodnight!',
];

export const EFFECTS3 = {
  stars: 'Stars!',
  confetti: 'Confetti!',
  whoosh: 'Whoosh!',
  boing: 'Boing!',
  giggle: 'Giggle!',
  toot: 'Toot toot!',
};

export const SHOWS3 = {
  'The Great Dino Bake-Off': () => makeShow('bakery', [
    ['who', 'cook', .18, .64, .22],
    ['who', 'trex', .78, .62, .28],
    ['who', 'triceratops', -.22, .64, .24],
    ['prop', 'cake', .5, 1.5, .18],
    ['who', 'eggling', .5, 1.55, .16],
  ], ({ say, go, zap, turn }) => {
    zap(.3, 'roll');
    say(.6, 0, 'Welcome to the Great Dino Bake-Off!');
    go(3.2, 4.4, 2, .36, .66);
    say(4.5, 2, 'I brought sprinkles on my horns!');
    turn(6.6, 1, -1);
    go(6.8, 7.8, 1, .7, .62);
    say(7.9, 1, 'Help! My arms are too short to stir!');
    zap(10.8, 'boing');
    say(11, 0, 'Then stir with your tail, T-Rex!');
    go(13.6, 14.4, 1, .6, .62);
    go(14.4, 15.2, 1, .76, .62);
    zap(15.4, 'magic');
    go(15.5, 16.4, 3, .52, .74);
    say(16.6, 0, 'Ta-da! One colossal birthday cake!');
    go(19.4, 20.4, 4, .52, .56);
    zap(20.4, 'boing');
    say(20.6, 4, 'Pip! I hatched for the frosting!');
    say(23.4, 2, 'Best surprise cake ever!');
    zap(25.2, 'confetti');
    zap(25.6, 'clap');
  }),

  'Captain Octopus and the Missing Sock': () => makeShow('coral', [
    ['who', 'octopus', .24, .6, .26],
    ['who', 'crab', .78, .74, .2],
    ['who', 'shark', 1.25, .52, .28],
    ['prop', 'chest', .5, .78, .18],
    ['prop', 'sock', .5, 1.5, .14],
  ], ({ say, go, zap, turn }) => {
    zap(.4, 'bubbles');
    say(.6, 0, 'Eight cold toes and only seven socks!');
    go(3.6, 4.8, 1, .68, .74);
    say(4.9, 1, 'Snip snap! Did you check the chest?');
    go(7.8, 9.2, 0, .42, .64);
    say(9.3, 0, 'Wait... who is swimming over there?');
    go(11.4, 13, 2, .78, .48);
    turn(13.1, 2, -1);
    say(13.2, 2, 'Hello! Do you like my new striped scarf?');
    go(15.6, 16.4, 4, .7, .58);
    zap(16.5, 'giggle');
    say(16.8, 0, 'Hey! That scarf is my eighth sock!');
    say(19.8, 2, 'Oops! No wonder it smelled like seaweed.');
    go(22.4, 23.4, 4, .32, .72);
    say(23.5, 1, 'Here, Shark. Take a treasure hat instead!');
    zap(25.8, 'hearts');
    zap(26.2, 'bubbles');
  }),

  'Astro-Cat Goes to Mars': () => makeShow('moonbase', [
    ['who', 'astrocat', .26, .64, .23],
    ['who', 'robot', .72, .64, .22],
    ['prop', 'rocket', .5, .58, .2],
    ['who', 'martian', 1.25, .64, .24],
    ['prop', 'cheese', .5, 1.5, .15],
  ], ({ say, go, zap, scene, turn }) => {
    say(.6, 0, 'Beep boop, Robot! Next stop: Mars!');
    say(3.4, 1, 'Engines warm! Three, two, blast off!');
    zap(6.1, 'boom');
    go(6.2, 7.4, 2, .5, -.25);
    zap(7.5, 'whoosh');
    scene(7.8, 'mars');
    go(8, 9, 2, .5, .68);
    say(9.2, 0, 'We made it! Is Mars made of cheese?');
    go(11.8, 13.2, 3, .78, .62);
    turn(13.3, 3, -1);
    say(13.4, 3, 'Welcome! Did somebody say cheese?');
    say(16.4, 1, 'Affirmative! Astro-Cat packed cheddar.');
    go(19, 19.8, 4, .52, .74);
    zap(19.9, 'stars');
    say(20.2, 3, 'Yum! Best space picnic in the galaxy!');
    go(22.8, 23.8, 0, .34, .5);
    go(23.8, 24.8, 0, .34, .66);
    say(24.9, 0, 'Time for a zero-gravity dance!');
    zap(26.2, 'confetti');
  }),

  'Detective Duck and the Midnight Pie': () => makeShow('kitchen', [
    ['who', 'granny', .22, .64, .22],
    ['who', 'duck', -.22, .66, .22],
    ['prop', 'lens', -.26, .62, .13],
    ['who', 'fox', 1.25, .66, .23],
    ['prop', 'pie', 1.3, .76, .15],
  ], ({ say, go, zap, scene, turn }) => {
    say(.5, 0, 'Oh dear! My blueberry pie has vanished!');
    zap(3.2, 'knock');
    zap(3.8, 'quack');
    go(4, 5.2, 1, .56, .66);
    go(4, 5.2, 2, .46, .64);
    say(5.3, 1, 'Detective Duck is on the case! Quack!');
    say(8.4, 1, 'Aha! Blue crumbs lead to the garden!');
    zap(11.2, 'whoosh');
    scene(11.5, 'garden');
    go(11.6, 12.6, 1, .34, .66);
    go(11.6, 12.6, 2, .44, .64);
    go(11.8, 12.8, 3, .76, .66);
    go(11.8, 12.8, 4, .68, .78);
    turn(12.9, 3, -1);
    say(13.2, 3, 'Nothing to see here. I am a blueberry bush.');
    zap(16.6, 'giggle');
    say(16.8, 1, 'A furry bush with a warm pie?');
    say(19.8, 3, 'Okay, okay... it smelled too delicious!');
    go(22.4, 23.4, 0, .18, .66);
    say(23.6, 0, 'Silly Fox! There is plenty for everyone.');
    zap(26, 'hearts');
  }),

  'The Cloud Who Lost Its Rain': () => makeShow('cloudland', [
    ['who', 'cloud', .36, .34, .24],
    ['who', 'sun', .76, .28, .22],
    ['who', 'frog', 1.25, .74, .2],
    ['who', 'rainbow', .5, 1.5, .26],
    ['prop', 'flower', .22, 1.5, .15],
  ], ({ say, go, zap, scene }) => {
    say(.6, 0, 'I am too shy to rain today.');
    say(3.6, 1, 'Let us peek down at the meadow!');
    zap(6.4, 'whoosh');
    scene(6.7, 'meadow');
    go(6.8, 7.8, 4, .22, .78);
    go(7, 8.2, 2, .74, .74);
    say(8.4, 2, 'Ribbit! My puddle is all dried up!');
    say(11.4, 1, 'Go on, little Cloud. You can do it!');
    go(14, 15, 0, .5, .3);
    say(15.2, 0, 'Okay... deep breath... tickly raindrops!');
    zap(17.8, 'rain');
    go(18.6, 19.6, 2, .74, .6);
    go(19.6, 20.4, 2, .74, .74);
    say(20.6, 2, 'Hooray! Splashy puddles are back!');
    zap(23, 'magic');
    go(23.1, 24.4, 3, .5, .44);
    say(24.6, 3, 'Rain plus sunshine means I arrive too!');
    zap(27, 'stars');
    zap(27.4, 'clap');
  }),

  'A Witch, a Wizard, and a Runaway Teapot': () => makeShow('wizardtower', [
    ['who', 'wizard', .24, .64, .24],
    ['who', 'teapot', .56, .68, .2],
    ['who', 'witch', 1.25, .64, .24],
    ['who', 'cupcake', -.25, .7, .2],
    ['prop', 'wand', .36, .62, .14],
  ], ({ say, go, zap, scene, turn }) => {
    say(.6, 0, 'Abracadabra! Brew me a cosy cup of tea!');
    zap(3.4, 'magic');
    zap(3.8, 'boing');
    go(3.8, 4.6, 1, .56, .34);
    go(4.6, 5.4, 1, .76, .66);
    say(5.5, 1, 'Wheee! You cast a bouncy spell on me!');
    go(8.4, 9.6, 2, .8, .64);
    turn(9.7, 2, -1);
    say(9.8, 2, 'Wizard! Hold your wand still!');
    go(12.2, 13, 4, .46, .48);
    zap(13.1, 'boom');
    scene(13.4, 'candyland');
    say(13.8, 0, 'Oopsie daisy! Where did my tower go?');
    go(16.6, 17.8, 3, .46, .7);
    say(18, 3, 'Welcome to Candy Land! Want frosting?');
    zap(20.8, 'bell');
    say(21, 1, 'A bouncing teapot AND giant cupcakes?');
    say(24, 2, 'Actually... let us NOT fix this spell!');
    zap(26.2, 'confetti');
    zap(26.6, 'clap');
  }),
};
