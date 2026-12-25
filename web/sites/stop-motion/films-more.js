// Ten more short films showcasing new sets, lights, bendable toys, clay and paper cut-outs.
export function makeMoreFilms({ set, walk, STAND }) {
  function knightDragon() {
    const s = set('castle', 'dawn'), k = s.add('knight', 110, 290), d = s.add('dragon', 510, 260, { f: -1 }), ch = s.add('chest', 320, 326, { s: .8 });
    s.snap('', 3);
    for (let i = 0; i < 8; i++) { k.x += 18; k.p = walk(i * .8); s.snap(i % 4 === 1 ? 'felt-step' : ''); }
    k.p = [...STAND]; d.e = 3; s.snap('lion-small', 2);
    k.e = 13; k.p = [-.15, -42, -32, 42, -32, -14, 62, 14, 62]; s.snap('boing', 2);
    d.e = 2; d.y -= 18; s.snap('giggle', 2); d.y += 18; s.snap('', 2);
    const cr = s.add('crown', 320, 290, { s: .65 }); s.l = 'golden';
    for (let i = 0; i < 6; i++) { cr.y -= 12; cr.a = Math.sin(i) * .15; k.e = 10; d.e = 2; s.snap(i === 0 ? 'unlock' : ''); }
    k.p = [0, -34, -28, 34, -28, -14, 62, 14, 62]; s.snap('sparkle', 4);
    for (let i = 0; i < 6; i++) { k.y = 290 - (i % 2) * 14; d.y = 260 - ((i + 1) % 2) * 18; s.snap(i % 2 ? '' : 'jump'); }
    k.y = 290; d.y = 260; s.snap('applause', 4); void ch; return s.shots;
  }

  function spacePicnic() {
    const s = set('cabin', 'starlight'), a = s.add('astro', 180, 286), z = s.add('alien', 460, 286, { f: -1 }), p = s.add('pizza', 320, 314, { s: .9 });
    s.snap('', 2);
    for (let i = 0; i < 6; i++) { a.p = [i % 2 ? .12 : -.12, -34, 18, 42, -36 + (i % 2) * 16, -14, 62, 14, 62]; z.e = 2; s.snap(i === 0 ? 'twinkle' : ''); }
    const ufo = s.add('ufo', -50, 120, { s: .7 });
    for (let i = 0; i < 9; i++) { ufo.x += 78; ufo.y = 120 + Math.sin(i * .8) * 18; s.snap(i === 1 ? 'whoosh' : ''); }
    s.out(ufo); s.bg = 'moon'; s.l = 'moonlight'; a.x = 200; z.x = 440; p.x = 320;
    const ck = s.add('cake', 320, 260, { s: .8 }); s.snap('pop', 2);
    for (let i = 0; i < 8; i++) { a.y = 286 - Math.sin(i / 7 * Math.PI) * 70; z.y = 286 - Math.sin(((i + 3) % 8) / 7 * Math.PI) * 70; a.e = 2; z.e = 18; s.snap(i === 2 ? 'eat' : i === 5 ? 'giggle' : ''); }
    a.y = z.y = 286; a.p = [...STAND]; z.p = [...STAND]; s.snap('sparkle', 4); void ck; return s.shots;
  }

  function circusHop() {
    const s = set('circus', 'disco'), b = s.add('bunny', 200, 282), pn = s.add('panda', 440, 282, { f: -1 }), dr = s.add('drum', 320, 336, { s: .9 });
    const balls = [0, 1, 2].map((i) => s.add('lump', 200 + (i - 1) * 32, 170, { c: [0, 2, 5][i], s: .5 }));
    s.snap('drum-roll', 3);
    for (let i = 0; i < 12; i++) {
      balls.forEach((q, j) => { const an = i * .7 + j * 2.09; q.x = 200 + Math.cos(an) * 44; q.y = 178 + Math.sin(an) * 48; });
      b.p = [Math.sin(i) * .12, -38, -14 + Math.sin(i) * 20, 38, -14 - Math.sin(i) * 20, -14, 62, 14, 62];
      pn.y = 282 - (i % 2) * 16; pn.e = 2;
      s.snap(i % 4 === 0 ? 'boing' : '');
    }
    const bl = s.add('balloon', 320, 300, { c: 7 });
    for (let i = 0; i < 7; i++) { bl.y -= 32; bl.x = 320 + Math.sin(i) * 14; s.snap(i === 0 ? 'pop' : ''); }
    b.e = 18; pn.e = 10; s.snap('applause', 4); void dr; return s.shots;
  }

  function underseaParade() {
    const s = set('reef', 'undersea'), sub = s.add('sub', -60, 220), wh = s.add('whale', -150, 140, { s: .9 }), oc = s.add('octo', 520, 300), fi = s.add('fish', 660, 260, { f: -1 });
    s.snap('bubbles', 2);
    for (let i = 0; i < 16; i++) {
      sub.x += 34; sub.y = 220 + Math.sin(i * .6) * 14;
      wh.x += 30; wh.y = 140 + Math.cos(i * .5) * 12;
      fi.x -= 32; fi.y = 250 + Math.sin(i * .9) * 18;
      oc.y = 300 - Math.abs(Math.sin(i * .7)) * 36; oc.e = i % 3 ? 2 : 3;
      s.snap(i % 5 === 0 ? 'bubbles' : i === 8 ? 'whale' : '');
    }
    sub.e = 2; wh.e = 2; oc.e = 18; s.snap('splash', 4); return s.shots;
  }

  function wizardTea() {
    const s = set('library', 'candle'), w = s.add('wizard', 180, 282), ct = s.add('cat', 450, 282, { f: -1 }), cup = s.add('cup', 320, 322, { s: .9 }), bk = s.add('book', 260, 330, { s: .8 });
    s.snap('', 2);
    for (let i = 0; i < 6; i++) { w.p = [.1, -34, 18, 42, -38 + i * 2, -14, 62, 14, 62]; s.snap(i === 2 ? 'magic' : ''); }
    for (let i = 0; i < 8; i++) { cup.y -= 18; cup.a = Math.sin(i) * .2; bk.y -= 14; bk.a = -Math.sin(i) * .18; ct.e = 10; s.snap(i === 0 ? 'sparkle' : ''); }
    const say = s.add('say', 450, 140, { t: 'Ooh, tea!' }); s.snap('cat', 4);
    s.out(say);
    for (let i = 0; i < 6; i++) { cup.x += 18; cup.y += 16; ct.e = 2; s.snap(i === 5 ? 'chime' : ''); }
    w.e = 2; w.p = [...STAND]; s.snap('giggle', 4); return s.shots;
  }

  function snowTrain() {
    const s = set('village', 'moonlight'), tr = s.add('train', -80, 316, { s: 1.05 }), pg = s.add('penguin', 460, 326, { f: -1, s: .85 }), sh = s.add('sheep', 540, 326, { f: -1, s: .85 });
    s.snap('', 2);
    for (let i = 0; i < 12; i++) {
      tr.x += 32; tr.y = 316 - (i % 2) * 3;
      if (i % 3 === 0) s.add('cloud', tr.x + 28, 250 - i * 4, { s: .32, e: undefined });
      s.snap(i === 2 || i === 8 ? 'train-toot' : '');
    }
    pg.e = 2; sh.e = 2; s.snap('sheep', 2);
    s.bg = 'train'; s.l = 'candle'; s.o = [];
    const pg2 = s.add('penguin', 120, 268), sh2 = s.add('sheep', 510, 268, { f: -1 }), cup = s.add('cup', 320, 256, { s: .8 });
    for (let i = 0; i < 8; i++) { pg2.a = i % 2 ? .08 : -.08; sh2.a = i % 2 ? -.08 : .08; cup.y = 256 - (i % 2) * 3; s.snap(i === 3 ? 'chime' : ''); }
    s.snap('good', 4); return s.shots;
  }

  function volcanoEscape() {
    const s = set('volcano', 'golden'), dp = s.add('dinopal', 180, 290), dn = s.add('dino', 340, 310), pl = s.add('plane', -60, 120, { s: .9 });
    s.snap('', 2); s.l = 'storm';
    for (let i = 0; i < 6; i++) { dp.e = 13; dn.e = 13; s.add('lump', 344 + (i % 2 ? 16 : -16), 96 - i * 14, { c: 1, s: .45 }); s.snap(i === 0 ? 'explode-soft' : ''); }
    for (let i = 0; i < 10; i++) { pl.x += 44; pl.y = 120 + Math.sin(i * .5) * 40; dp.p = walk(i * .9); dp.x += 12; dn.x += 10; s.snap(i === 2 ? 'whoosh' : ''); }
    s.bg = 'clouds'; s.l = 'day'; s.o = [];
    const pl2 = s.add('plane', 180, 210, { s: 1.1 }), dp2 = s.add('dinopal', 180, 164, { s: .55, e: 2 });
    for (let i = 0; i < 9; i++) { pl2.x += 34; dp2.x += 34; pl2.y = 210 + Math.sin(i) * 12; dp2.y = pl2.y - 46; s.snap(i === 4 ? 'giggle' : ''); }
    s.snap('win', 4); return s.shots;
  }

  function paperRocket() {
    const s = set('clouds', 'rainbow');
    const slide = (k, x, y, more, from, z = 'page') => {
      const o = s.add(k, from[0], from[1], more);
      for (let i = 1; i <= 4; i++) { const u = i / 4; o.x = from[0] + (x - from[0]) * u; o.y = from[1] + (y - from[1]) * u; s.snap(i === 1 ? z : ''); }
      return o;
    };
    const parts = [
      slide('square', 320, 240, { c: 9, s: 1.6 }, [320, 440]),
      slide('tri', 320, 150, { c: 0, s: 1.5 }, [320, -40]),
      slide('tri', 256, 286, { c: 0, s: .9, a: -.5 }, [-40, 286], 'snip'),
      slide('tri', 384, 286, { c: 0, s: .9, a: .5 }, [680, 286], 'snip'),
      slide('circle', 320, 224, { c: 5, s: .8 }, [-40, 140], 'pop'),
    ];
    s.snap('sparkle', 3);
    const flame = s.add('burst', 320, 318, { c: 2, s: .9 });
    for (let i = 0; i < 10; i++) {
      for (const p of parts) p.y -= 10 + i * 5;
      flame.y -= 10 + i * 5; flame.s = .8 + (i % 2) * .35;
      s.snap(i === 0 ? 'rocket' : '');
    }
    s.snap('twinkle', 4); return s.shots;
  }

  function bakerySurprise() {
    const s = set('bakery', 'rosy'), pn = s.add('panda', 180, 284), cc = s.add('claycat', 470, 326), gf = s.add('gift', 320, 324);
    s.snap('', 2);
    for (let i = 0; i < 6; i++) { gf.a = i % 2 ? .14 : -.14; gf.w = i % 2 ? 1.15 : .9; pn.e = 20; cc.e = 20; s.snap(i % 2 ? '' : 'knock'); }
    s.out(gf);
    const ck = s.add('cake', 320, 316, { s: 1.1 }), ic = s.add('icecream', 260, 318, { s: .85 });
    pn.e = 10; cc.e = 17; s.snap('pop', 3);
    for (let i = 0; i < 8; i++) { pn.p = [i % 2 ? .12 : -.12, -38, -28, 38, -28, -14, 62, 14, 62]; cc.y = 326 - (i % 2) * 18; s.snap(i === 2 ? 'giggle' : ''); }
    pn.p = [...STAND]; cc.y = 326; s.snap('applause', 4); void ck; void ic; return s.shots;
  }

  function rooftopBand() {
    const s = set('rooftop', 'neon'), b = s.add('bunny', 150, 276), ct = s.add('cat', 320, 276), rb = s.add('robot', 490, 276);
    const gt = s.add('guitar', 190, 294, { s: .8, a: -.4 }), dr = s.add('drum', 320, 336, { s: .85 });
    s.snap('countdown', 2);
    for (let i = 0; i < 14; i++) {
      const u = i % 2;
      b.p = [u ? .15 : -.15, -32, u ? -10 : 12, 34, u ? 8 : -16, -14, 62, 14, 62];
      ct.p = [u ? -.12 : .12, -34, u ? -24 : 4, 34, u ? 4 : -24, -14, 62, 14, 62];
      rb.p = [0, -38, u ? -34 : 10, 38, u ? 10 : -34, -16, u ? 54 : 62, 16, u ? 62 : 54];
      gt.a = u ? -.3 : -.52; dr.w = u ? 1.12 : .95;
      b.e = ct.e = rb.e = u ? 2 : 18;
      s.snap(i % 4 === 0 ? 'drum-roll' : i % 4 === 2 ? 'chime' : '');
    }
    const stars = [140, 320, 500].map((x) => s.add('star', x, 130, { c: 2, s: .7 }));
    s.snap('applause', 5); void stars; return s.shots;
  }

  return [
    ['The Castle Knight', knightDragon, 9, 'Try switching the light from dawn to golden hour when the treasure appears.'],
    ['Space Picnic', spacePicnic, 9, 'Jump from a spaceship cabin straight onto the moon in one cut!'],
    ['Circus Hop', circusHop, 10, 'Move three clay balls in a little circle to make juggling.'],
    ['Undersea Parade', underseaParade, 9, 'Wiggle each sea creature up and down as it swims across.'],
    ["Wizard's Tea Party", wizardTea, 8, 'Lift a prop a tiny bit each photo to make it float like magic.'],
    ['The Snow Train', snowTrain, 9, 'Cut from the outside of the train to the cosy carriage inside.'],
    ['Volcano Escape', volcanoEscape, 9, 'Thunder flash lighting makes an exciting adventure scene.'],
    ['Paper Rocket', paperRocket, 11, 'Build a whole vehicle out of paper shapes, then blast it off.'],
    ['Bakery Surprise', bakerySurprise, 9, 'Wiggle a present box, then swap it for cake and ice cream!'],
    ['Rooftop Band', rooftopBand, 10, 'Move three poseable toys in time with each other for a concert.'],
  ];
}
