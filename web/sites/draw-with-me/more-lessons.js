// Fifty-six more step-by-step drawings, in the same 200 by 200 box.
const ring = (x, y, r, q = r) => `M${x - r} ${y}a${r} ${q} 0 1 0 ${r * 2} 0a${r} ${q} 0 1 0 ${-r * 2} 0`;
const dot = (x, y, r = 3) => ring(x, y, r);
const star = (x, y, r = 10, k = 0.45) => {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 ? r * k : r;
    const px = +(x + Math.cos(a) * rad).toFixed(1);
    const py = +(y + Math.sin(a) * rad).toFixed(1);
    d += (i ? 'L' : 'M') + `${px} ${py}`;
  }
  return d + 'z';
};

export const MORE_LESSONS = [
  // ---- Fur & feathers (6 new)
  {
    name: 'Fox',
    steps: [
      ['A cheeky triangle face with rounded cheeks.', ['M52 72q12-28 48-28t48 28q-10 34-48 44-38-10-48-44z']],
      ['Two big pointy ears on top.', ['M58 58L44 16l38 30M60 52L52 28l22 18', 'M142 58l14-42-38 30M140 52l8-24-22 18']],
      ['White cheek lines, bright eyes and a shiny black nose.', ['M54 78q22 14 46 24 24-10 46-24', dot(80, 74, 4), dot(120, 74, 4), ring(100, 108, 6, 4.5)]],
      ['A neat sitting body, like a teardrop.', ['M78 112q-20 34-12 72h68q8-38-12-72']],
      ['Two front legs, paws and a fluffy chest.', ['M84 184v-36M116 184v-36M72 184q0-10 12-10M128 184q0-10-12-10', 'M86 116l8 14 6-8 6 8 8-14']],
      ['A huge bushy tail curled round, with a snowy tip.', ['M134 176q48 4 50-38 0-34-26-34-18 2-14 26 2 14-12 18', 'M162 110q6 10-2 18 10 2 14 12']],
    ],
  },
  {
    name: 'Bear',
    steps: [
      ['A big friendly round head.', [ring(100, 74, 42, 38)]],
      ['Two round ears perched on top.', ['M62 50a16 16 0 1 1 24-14M114 36a16 16 0 1 1 24 14', ring(68, 42, 7), ring(132, 42, 7)]],
      ['A big cosy snout, a nose and a gentle smile.', [ring(100, 86, 18, 13), ring(100, 80, 7, 5), 'M100 85v7M92 92q8 6 16 0', dot(82, 68, 4), dot(118, 68, 4)]],
      ['A plump round tummy, sitting down.', ['M66 104q-24 28-14 70 10 14 48 14t48-14q10-42-14-70', ring(100, 146, 26, 28)]],
      ['Two cuddly arms and two big round paws.', ['M60 116q-20 22-8 44 10 4 18-10M140 116q20 22 8 44-10 4-18-10', ring(68, 178, 18, 12), ring(132, 178, 18, 12)]],
      ['Paw pads, and a little pot of honey.', [dot(68, 180, 5), dot(60, 172, 2.5), dot(68, 170, 2.5), dot(76, 172, 2.5), dot(132, 180, 5), dot(124, 172, 2.5), dot(132, 170, 2.5), dot(140, 172, 2.5), 'M158 148h26q6 18-4 32h-18q-10-14-4-32zM156 144h30v6h-30zM160 156q6 6 11 0 6 6 11 0']],
    ],
  },
  {
    name: 'Giraffe',
    steps: [
      ['A small oval head up high, with a gentle snout.', ['M44 48q-12-2-12-12 2-12 20-14 8-12 24-10 18 4 16 20-4 18-24 18-14 2-24-2']],
      ['Two little bobble horns and a leafy ear.', ['M70 14L64 4M80 14l4-10', ring(63, 4, 3.5), ring(84, 4, 3.5), 'M88 20q14-8 20 2-8 10-18 6']],
      ['A super long neck going all the way down.', ['M74 48L98 118M90 36l26 76']],
      ['A tilted back and a rounded tummy.', ['M116 112q36-4 46 22 4 18-10 22H98q-14-4-8-22l8-16']],
      ['Four tall thin legs with little hooves.', ['M96 154v34h10v-32M114 156v32h10v-32M134 156v32h10v-32M150 152v36h10v-34', 'M96 182h10M114 182h10M134 182h10M150 182h10']],
      ['A face, lots of spots, a tuft of mane and a swishy tail.', [dot(66, 28, 3), dot(40, 38, 1.5), 'M42 46q8 4 14-2', 'M162 124q14 6 14 28M172 152l4 10 4-10', ring(90, 68, 5), ring(100, 92, 6), ring(116, 128, 7), ring(138, 132, 8), ring(126, 146, 5), 'M92 44l6-2M96 58l6-2M100 72l6-2M104 86l6-2']],
    ],
  },
  {
    name: 'Panda',
    steps: [
      ['A wide, squashy round head.', [ring(100, 74, 46, 38)]],
      ['Two round black ears on top.', [ring(62, 42, 14), ring(138, 42, 14)]],
      ['Big oval eye patches, tiny eyes and a little nose.', ['M72 68q8-12 18-6 6 10-4 18-12 4-14-12z', 'M128 68q-8-12-18-6-6 10 4 18 12 4 14-12z', dot(82, 72, 3.5), dot(118, 72, 3.5), 'M94 86h12l-6 6zM100 92q-6 6-12 1M100 92q6 6 12 1']],
      ['A round roly-poly tummy.', ['M64 106q-22 30-10 66 12 14 46 14t46-14q12-36-10-66', 'M62 118q38 14 76 0']],
      ['Two chunky arms and big round feet.', ['M60 116q-20 18-10 40 12 4 22-8M140 116q20 18 10 40-12 4-22-8', ring(70, 176, 18, 13), ring(130, 176, 18, 13), dot(70, 178, 5), dot(130, 178, 5)]],
      ['A tall stick of bamboo to nibble.', ['M156 184l14-130M164 184l14-130M158 156h8M161 128h8M164 100h8M167 74h8', 'M169 78q16-10 22 0-8 10-22 0M166 104q-16-8-22 2 10 8 22-2']],
    ],
  },
  {
    name: 'Koala',
    steps: [
      ['A big round head.', [ring(100, 82, 38, 34)]],
      ['Two enormous fluffy ears, sticking out wide.', ['M64 68q-34-26-40 8-4 28 24 28 12 0 18-10', 'M136 68q34-26 40 8 4 28-24 28-12 0-18-10', 'M54 78q-14-6-16 8 2 12 14 10M146 78q14-6 16 8-2 12-14 10']],
      ['A big oval nose, button eyes and a cosy smile.', [ring(100, 86, 10, 14), dot(80, 78, 4), dot(120, 78, 4), 'M92 104q8 6 16 0']],
      ['A sleepy body curled round a branch.', ['M72 112q-18 28-6 62 14 12 34 12t34-12q12-34-6-62']],
      ['A tree branch right across the front, and cuddly paws holding it.', ['M16 146q84-16 168 6M16 162q84-16 168 6', ring(72, 142, 12, 9), ring(128, 142, 12, 9), ring(76, 174, 13, 9), ring(124, 174, 13, 9)]],
      ['Gum leaves growing off the branch.', ['M34 140q-12-20 4-28 14 10 4 26M166 148q12-20 24-12-2 18-18 16M156 164q12 18 0 26-14-8-6-24']],
    ],
  },
  {
    name: 'Duck',
    steps: [
      ['A round head, with a cheeky feather tuft on top.', ['M52 70a28 26 0 1 0 56 0 28 26 0 1 0-56 0', 'M76 44q-6-16 6-14 2-10 10-4-4 10-6 18']],
      ['A long flat quacky bill, and a bright eye.', ['M52 70q-24-4-28 8 4 12 30 10', 'M26 78q12 4 24 0', dot(68, 64, 4)]],
      ['A plump body like a cosy boat.', ['M72 96q-12 24 2 44 18 18 54 16 32-2 46-32-12-6-26-4-16-20-44-20']],
      ['A neat folded wing on its side.', ['M88 118q28-14 54 6-16 20-48 16-12-6-6-22z', 'M116 124q10 2 18 6M108 132q12 2 20 4']],
      ['Two little webbed feet paddling underneath.', ['M90 156v18l-14 10h28l-6-10M118 156v18l-10 10h26l-8-10']],
      ['Ripples on the pond, and a tuft of reeds.', ['M18 176q24 8 48 0 24 8 48 0 24 8 48 0', 'M172 174q-4-36-10-58M180 174q4-42 6-66M166 130q6-14 10 0']],
    ],
  },

  // ---- Splash & buzz (5 new)
  {
    name: 'Whale',
    steps: [
      ['A huge round dome for the whale’s head and back.', ['M26 124q0-66 64-66 44 0 58 46']],
      ['A long swooping tummy, and a giant smiling mouth.', ['M26 124q20 34 74 34 40 0 64-24', 'M28 128q32 10 62-4']],
      ['A curving tail and two big flukes.', ['M146 104q20 14 24-16M162 134q16-10 16-46', 'M170 88q-22-14-34-2 10 12 28 10M170 88q14-20 26-10-6 18-22 18']],
      ['A friendly eye and a side flipper.', [dot(60, 108, 4.5), 'M86 146q-10 26 14 34 12-12 8-32']],
      ['Stripes along its tummy.', ['M40 138q16 14 24 18M58 134q16 16 26 22M76 130q10 12 18 16']],
      ['A big fountain of water spraying from the top!', ['M88 56q-4-26-26-34M94 56q4-28 28-34M91 56V18', ring(54, 24, 5), ring(130, 26, 5), 'M12 172q22-10 44 0 22-10 44 0 22-10 44 0 22-10 44 0']],
    ],
  },
  {
    name: 'Turtle',
    steps: [
      ['A domed shell, flat along the bottom.', ['M48 128q4-68 62-68t62 68z']],
      ['A neat rim all along the bottom of the shell.', ['M42 128q68 12 136 0v8q-68 12-136 0z']],
      ['A gentle neck and a round head poking out.', ['M52 122q-20-6-26-22-14-14 0-28 16-10 28 4 6 12 4 24']],
      ['A bright eye and a happy little smile.', [dot(34, 84, 3.5), 'M20 94q10 6 18 0']],
      ['Four sturdy legs and a tiny pointy tail.', ['M62 138v28h22v-26M134 138v28h22v-26M86 140v20h16v-20M116 140v20h16v-20', 'M172 126l16 8-14 6']],
      ['Patchwork shapes on the shell, and a little daisy.', ['M88 94l16-14h18l16 14-10 22h-30zM104 80V60M122 80V60M88 94l-32 4M138 94l30 4M98 116l-10 14M128 116l10 14', 'M16 172h168', ring(26, 152, 4), ring(26, 144, 4), ring(33, 150, 4), ring(30, 158, 4), ring(22, 158, 4), ring(19, 150, 4), 'M26 158v14']],
    ],
  },
  {
    name: 'Ladybird',
    steps: [
      ['A big round circle for its shiny shell.', [ring(100, 114, 52, 54)]],
      ['A straight line right down the middle for its wings.', ['M100 60v108']],
      ['A half-circle head on top.', ['M72 68q4-28 28-28t28 28']],
      ['Two big eyes and two curly feelers.', [ring(88, 52, 6), ring(112, 52, 6), dot(88, 52, 2.5), dot(112, 52, 2.5), 'M86 42q-12-20-26-16M114 42q12-20 26-16', dot(58, 26, 3), dot(142, 26, 3)]],
      ['Matching spots on both sides of its shell.', [ring(74, 92, 9), ring(126, 92, 9), ring(68, 124, 10), ring(132, 124, 10), ring(82, 148, 7), ring(118, 148, 7)]],
      ['Six bent little legs, and a leaf underneath.', ['M52 94l-18-8-10 10M48 116l-22 2-8 12M54 140l-18 12-4 14', 'M148 94l18-8 10 10M152 116l22 2 8 12M146 140l18 12 4 14', 'M18 178q82 18 164-6']],
    ],
  },
  {
    name: 'Crab',
    steps: [
      ['A wide oval shell, like a flat pebble.', [ring(100, 122, 52, 34)]],
      ['Two eyes on tall stalks.', ['M82 90V66M118 90V66', ring(82, 58, 10), ring(118, 58, 10), dot(82, 58, 4), dot(118, 58, 4)]],
      ['A big cheeky smile across the front.', ['M76 124q24 18 48 0', 'M72 120l4 4M128 120l-4 4']],
      ['Two big snappy claws raised up high!', ['M56 106q-24-12-24-36', 'M32 70q-20-16-8-34 12 4 14 18 8-14 20-12 6 20-18 30', 'M144 106q24-12 24-36', 'M168 70q20-16 8-34-12 4-14 18-8-14-20-12-6 20 18 30']],
      ['Six bendy legs, three on each side.', ['M50 124l-22 6-10 14M52 136l-20 12-8 16M60 148l-16 18-4 14', 'M150 124l22 6 10 14M148 136l20 12 8 16M140 148l16 18 4 14']],
      ['Sandy beach, a tiny shell and ocean waves.', ['M10 182q90-10 180 0', 'M14 24q16-10 32 0 16-10 32 0M122 24q16-10 32 0 16-10 32 0', dot(36, 174, 2), dot(164, 176, 2), dot(102, 174, 2)]],
    ],
  },
  {
    name: 'Jellyfish',
    steps: [
      ['A bouncy round bell, like an upside-down bowl.', ['M44 96q0-66 56-66t56 66']],
      ['A frilly, wavy edge along the bottom.', ['M44 96q10 14 22 0 12 14 22 0 12 14 24 0 12 14 22 0 12 14 22 0']],
      ['Two big sparkly eyes and a sweet smile.', [ring(82, 68, 9), ring(118, 68, 9), dot(84, 68, 4), dot(116, 68, 4), 'M92 80q8 8 16 0']],
      ['Four long wiggly tentacles trailing down.', ['M60 104q-12 22 4 40 12 18-6 36', 'M86 106q12 22-4 42-12 18 6 34', 'M114 106q-12 22 4 42 12 18-6 34', 'M140 104q12 22-4 40-12 18 6 36']],
      ['Two curly ribbons drifting in the middle.', ['M74 106q-4 20 8 34-8 16 4 32', 'M126 106q4 20-8 34 8 16-4 32']],
      ['Spots on its bell, and floating bubbles.', [ring(66, 48, 6), ring(100, 42, 7), ring(132, 50, 6), ring(26, 62, 7), ring(20, 40, 4), ring(176, 76, 8), ring(182, 50, 5)]],
    ],
  },

  // ---- Once upon a time (5 new)
  {
    name: 'Fairy',
    steps: [
      ['A round face with a bouncy hair bun on top.', [ring(100, 64, 22), ring(100, 32, 12), 'M78 60q16-12 44 0']],
      ['Two sweet eyes and a happy smile.', [dot(92, 64, 3), dot(108, 64, 3), 'M94 74q6 6 12 0']],
      ['A fluttery dress shaped like flower petals.', ['M88 86l-24 58 18-10 18 14 18-14 18 10-24-58z', 'M86 96q14 6 28 0']],
      ['Two big sparkly wings on each side.', ['M86 92Q40 50 22 76q-6 32 32 38 18 2 32-8', 'M114 92q46-42 64-16 6 32-32 38-18 2-32-8', 'M78 112q-34 8-30 34 14 14 34-6', 'M122 112q34 8 30 34-14 14-34-6']],
      ['Little arms, dancing legs and pointy slippers.', ['M88 94L62 84M112 94l28-14', 'M90 144l-6 38 10 2M110 144l6 38-10 2']],
      ['A magic wand with a star, and fairy dust!', ['M140 80l24-34', star(168, 40, 12), star(36, 42, 7), star(174, 134, 7), dot(154, 62, 2.5), dot(176, 64, 2), dot(44, 152, 2.5)]],
    ],
  },
  {
    name: 'Ghost',
    steps: [
      ['A tall cosy arch, like a big thumb.', ['M48 164V94q0-64 52-64t52 64v70']],
      ['A wavy bottom edge so it floats in the air.', ['M48 164q14-16 26 0 14 16 26 0 14-16 26 0 14 16 26 0']],
      ['Two big friendly eyes and a surprised O mouth.', [ring(82, 82, 10, 12), ring(118, 82, 10, 12), dot(84, 80, 4), dot(116, 80, 4), ring(100, 108, 8, 10)]],
      ['Two stubby arms waving hello.', ['M48 108q-26-8-22-26 10-8 22 6', 'M152 108q26-8 22-26-10-8-22 6']],
      ['Rosy cheeks and a silly bow tie.', [ring(66, 98, 6, 4), ring(134, 98, 6, 4), 'M100 128l-16-8v16zM100 128l16-8v16z', dot(100, 128, 3.5)]],
      ['Twinkly stars and a tiny crescent moon.', [star(32, 42, 9), star(168, 44, 8), star(172, 144, 7), 'M36 138a12 12 0 1 0 6 20 10 10 0 0 1-6-20']],
    ],
  },
  {
    name: 'Monster',
    steps: [
      ['A big squashy pear-shaped body.', ['M52 152q-10-44 6-76 12-30 42-30t42 30q16 32 6 76-10 14-48 14t-48-14z']],
      ['Two stripy little horns on top.', ['M74 52q-12-22 2-32 10 10 10 28M126 52q12-22-2-32-10 10-10 28', 'M70 38h12M118 38h12']],
      ['One giant friendly eye right in the middle!', [ring(100, 82, 22), ring(100, 82, 10), dot(103, 80, 4), 'M80 56q20-8 40 0']],
      ['A huge grin with pointy silly teeth.', ['M66 116q34 26 68 0-34 8-68 0z', 'M80 120l6 10 6-9M108 121l6 9 6-10']],
      ['Waving furry arms and two big stompy feet.', ['M50 104q-26-6-28-28M150 104q26-6 28-28', 'M16 74l6-10 4 10 6-8 2 10M184 74l-6-10-4 10-6-8-2 10', 'M72 164v20H54q0-10 18-10M128 164v20h18q0-10-18-10']],
      ['Polka dots and fuzzy tufts of hair.', [ring(68, 144, 7), ring(132, 140, 8), ring(118, 152, 5), ring(84, 154, 4), 'M94 46l6-14 6 14']],
    ],
  },
  {
    name: 'Crown',
    steps: [
      ['A wide curved band along the bottom.', ['M34 146q66 18 132 0v18q-66 18-132 0z']],
      ['Zigzag up and down for five royal points.', ['M34 146L22 76l34 36 22-48 22 44 22-44 22 48 34-36-12 70']],
      ['Little round pearls sitting on every tip.', [ring(22, 68, 7), ring(78, 56, 7), ring(100, 50, 9), ring(122, 56, 7), ring(178, 68, 7)]],
      ['A big sparkling diamond right in the middle.', ['M100 106l14 18-14 18-14-18z']],
      ['More jewels lined up along the band.', [ring(54, 158, 6), ring(78, 162, 6), ring(100, 164, 7), ring(122, 162, 6), ring(146, 158, 6), ring(60, 126, 6), ring(140, 126, 6)]],
      ['Twinkling sparkles so everyone knows it is shiny.', [star(44, 34, 9), star(156, 34, 9), star(100, 22, 10), 'M16 116l6 4M184 116l-6 4']],
    ],
  },
  {
    name: 'Treasure chest',
    steps: [
      ['A sturdy wooden box for the bottom.', ['M34 108h132v68H34z']],
      ['The lid propped wide open behind it.', ['M34 108L44 60q56-24 112 0l10 48']],
      ['Iron straps and a chunky gold lock in front.', ['M54 108v68M66 108v68M134 108v68M146 108v68', 'M86 116h28v26H86z', ring(100, 126, 4), 'M100 130v7']],
      ['Heaps of round gold coins spilling over the top!', [ring(58, 102, 10), ring(76, 98, 11), ring(96, 96, 11), ring(118, 98, 11), ring(138, 102, 10), ring(86, 86, 9), ring(108, 86, 10), ring(128, 88, 9)]],
      ['A sparkling gem, and a pearl necklace hanging out.', ['M96 76l10-14h14l10 14-17 14z', 'M140 108q16 14 8 34', dot(148, 116, 3), dot(151, 126, 3), dot(149, 136, 3)]],
      ['Planks on the lid, and golden sparkles everywhere.', ['M42 74q58-16 116 0M38 90q62-12 124 0', star(34, 36, 9), star(104, 24, 11), star(168, 38, 9), ring(24, 174, 7), ring(176, 174, 7)]],
    ],
  },

  // ---- Things that go (7 new)
  {
    name: 'Submarine',
    steps: [
      ['A big round oval body, like a giant pebble.', [ring(98, 122, 68, 36)]],
      ['A little tower on top, and a curly periscope.', ['M78 88V62h38v26', 'M96 62V36q0-10 12-10h14v10h-14']],
      ['Three round porthole windows along the side.', [ring(64, 122, 12), ring(98, 122, 12), ring(132, 122, 12), ring(64, 122, 7), ring(98, 122, 7), ring(132, 122, 7)]],
      ['A spinning propeller and tail fins at the back.', ['M166 116h12v12h-12', 'M178 122q12-22 4-28-8 4-4 28M178 122q12 22 4 28-8-4-4-28', 'M150 96l16-14v18M150 148l16 14v-18']],
      ['A nose stripe and a little hatch.', ['M44 96q-10 26 0 52', 'M86 62q10-8 22 0', 'M122 26l6 5-6 5']],
      ['Bubbles floating up, and wiggly seaweed below.', [ring(34, 76, 6), ring(26, 52, 9), ring(38, 30, 5), 'M26 188q-8-14 4-24 8-12-4-22M164 188q8-14-4-24-8-12 4-22M10 188h180']],
    ],
  },
  {
    name: 'Aeroplane',
    steps: [
      ['A long smooth body, pointy at the back and round at the front.', ['M26 104q0-20 34-22h94l26 16-26 22H60q-34-2-34-16z']],
      ['A tall tail fin at the back.', ['M148 84l24-38h16l-8 46']],
      ['Two big swept wings, one in front and one behind.', ['M84 114L58 158h24l36-40', 'M88 82L72 48h20l26 34']],
      ['A cockpit window at the front and round windows along the side.', ['M36 96q6-10 24-10v14H36z', ring(76, 98, 6), ring(96, 98, 6), ring(116, 98, 6), ring(136, 98, 6)]],
      ['A nose propeller spinning fast.', ['M26 98h-8v12h8', 'M18 104q-10-28 0-32 10 4 0 32M18 104q-10 28 0 32 10-4 0-32']],
      ['Fluffy clouds and a swoosh trail behind.', ['M18 40q-8-12 6-16 8-10 22-4 14-2 14 10 8 8-4 14H22q-10-2-4-4z', 'M132 164q-8-12 6-16 8-10 22-4 14-2 14 10 8 8-4 14h-34q-10-2-4-4z', 'M182 96h14M178 108h18']],
    ],
  },
  {
    name: 'Helicopter',
    steps: [
      ['A fat bubble body, like a giant egg.', ['M34 114q0-40 50-40 42 0 46 38-4 32-46 34-50 0-50-32z']],
      ['A long tail sticking out the back, with a tiny tail fin.', ['M126 102l56-10v14l-54 14', 'M172 94l12-22h10l-4 32']],
      ['Big landing skids underneath.', ['M58 144v20M106 144v20', 'M36 154q0 12 14 12h78q10 0 12-8']],
      ['A huge spinning rotor blade right on top!', ['M78 74V54h8v20', 'M16 54q66-10 132 0-66 10-132 0z', ring(184, 86, 10)]],
      ['A wide bubble window so the pilot can see out.', ['M36 108q4-28 42-28v32H36z', 'M88 94h22v18H88z']],
      ['A stripe along the side, whoosh lines and fluffy clouds.', ['M36 124h92', 'M48 36q34-8 68 0', 'M22 32q-8-10 6-14 8-8 18-2 10-2 10 8 6 6-4 10H26z', 'M140 36q-8-10 6-14 8-8 18-2 10-2 10 8 6 6-4 10h-26z']],
    ],
  },
  {
    name: 'Hot air balloon',
    steps: [
      ['A giant light-bulb shape floating high up.', ['M100 18q56 0 56 54 0 40-32 62H76q-32-22-32-62 0-54 56-54z']],
      ['Long curvy stripes going from top to bottom.', ['M100 18v116', 'M100 18q-28 52-14 116M100 18q28 52 14 116']],
      ['A fun zigzag pattern right across the middle.', ['M44 74l14 14 14-14 14 14 14-14 14 14 14-14 14 14 14-14']],
      ['Four ropes hanging down to a cosy wicker basket.', ['M80 134l4 24M120 134l-4 24M92 134v24M108 134v24', 'M80 158h40l-4 26H84z']],
      ['Criss-cross lines on the basket, and a warm flame.', ['M82 166h36M83 175h34M94 158v26M106 158v26', 'M100 140q-6 8 0 14 6-6 0-14z']],
      ['Fluffy clouds and two little birds flying past.', ['M12 114q-6-10 6-12 6-8 16-2 10-2 10 8 6 6-4 10H16z', 'M152 44q-6-10 6-12 6-8 16-2 10-2 10 8 6 6-4 10h-24z', 'M22 44q8-8 12 0 6-8 12 0M158 132q8-8 12 0 6-8 12 0']],
    ],
  },
  {
    name: 'Fire engine',
    steps: [
      ['A long boxy truck body, with a cab at the front.', ['M24 144V74h104v70M128 84h36l14 26v34H24z']],
      ['Two big strong wheels with hubcaps.', [ring(56, 148, 20), ring(144, 148, 20), ring(56, 148, 9), ring(144, 148, 9)]],
      ['A cab window, headlights and shiny bumpers.', ['M134 92h24l10 18h-34z', 'M16 134h12v12H16zM174 134h12v12h-12z', ring(176, 120, 4)]],
      ['A long rescue ladder stretched across the roof.', ['M20 62h116M20 74h116M34 62v12M52 62v12M70 62v12M88 62v12M106 62v12M124 62v12']],
      ['A flashing siren light on top, and storage doors.', ['M140 84v-12q6-6 12 0v12', 'M134 62l-6-8M146 58v-10M158 62l6-8', 'M40 94h34v28H40zM84 94h34v28H84z']],
      ['A wiggly hose, and a road to zoom along.', ['M44 108q12-10 26 0-12 10-26 0', 'M6 170h188M24 180h26M74 180h26M124 180h26']],
    ],
  },
  {
    name: 'Tractor',
    steps: [
      ['A boxy engine bonnet at the front.', ['M102 96h64q8 0 8 10v34h-72z']],
      ['A tall cab behind it with a flat roof.', ['M42 54h60v86H42z', 'M34 54q4-10 12-10h54q8 0 10 10z']],
      ['One enormous back wheel, and one small front wheel!', [ring(66, 142, 32), ring(152, 156, 18), ring(66, 142, 14), ring(152, 156, 7)]],
      ['A big window, a seat and a steering wheel.', ['M52 64h40v34H52z', 'M84 98l6-14M82 82l14 4', 'M54 98v-12h12v12']],
      ['A tall chimney pipe and grille lines on the front.', ['M142 96V64l10-10', 'M162 106h12M162 116h12M162 126h12', ring(176, 108, 4)]],
      ['Puffs of smoke, and a bumpy muddy field.', ['M156 48q-8-4-4-12 6-6 14-2 8-8 16 0 4 10-6 14-8 6-20 0', 'M6 176q24-6 48 0 24-6 48 0 24-6 48 0 24-6 40 0']],
    ],
  },
  {
    name: 'Sailing boat',
    steps: [
      ['A curved boat hull, flat along the top.', ['M26 132h148q-12 34-36 38H58q-24-4-32-38z']],
      ['A tall straight mast right up the middle.', ['M96 132V24h6v108']],
      ['A huge triangle sail, puffed out with wind.', ['M102 32q48 34 58 92H102z']],
      ['A smaller front sail on the other side.', ['M96 42Q60 76 42 124h54z']],
      ['A fluttery little flag on top, and round portholes.', ['M96 24V12l24 6-24 6', ring(70, 150, 6), ring(100, 150, 6), ring(130, 150, 6), 'M32 142h136']],
      ['Bouncy sea waves and a bright smiling sun.', ['M6 172q16-12 32 0 16-12 32 0 16-12 32 0 16-12 32 0 16-12 32 0 16-12 28 0', ring(36, 36, 14), 'M36 14v-6M36 58v6M14 36H8M58 36h6M20 20l-4-4M52 52l4 4M52 20l4-4M20 52l-4 4']],
    ],
  },

  // ---- Up in space (8 new)
  {
    name: 'Astronaut',
    steps: [
      ['A big round space helmet.', [ring(100, 60, 34)]],
      ['A shiny visor window, with a smiling face inside.', ['M76 58q0-18 24-18t24 18q0 18-24 18t-24-18z', dot(90, 56, 3), dot(110, 56, 3), 'M92 66q8 6 16 0']],
      ['A puffy spacesuit body and backpack straps.', ['M70 92h60q8 0 8 10v44H62v-44q0-10 8-10z', 'M54 96h8v38h-8M138 96h8v38h-8']],
      ['Two floating puffy arms with big space gloves.', ['M62 100q-26-4-32-24 10-8 18 0 4 10 14 12', 'M138 100q26 8 32 26-10 8-18 0-4-10-14-12', 'M48 94v12M152 104v12']],
      ['Sturdy space legs and big moon boots.', ['M72 146v30h22v-30M106 146v30h22v-30', 'M66 176h28v12H66zM106 176h28v12h-28z']],
      ['Buttons on the chest, an aerial and floating stars.', ['M82 104h36v22H82z', dot(92, 114, 3), dot(108, 114, 3), 'M100 26V14', ring(100, 11, 3.5), star(32, 34, 9), star(168, 44, 9), star(170, 158, 7), ring(30, 154, 10)]],
    ],
  },
  {
    name: 'Alien',
    steps: [
      ['A wide upside-down teardrop head.', ['M52 72q0-38 48-38t48 38q0 34-48 42-48-8-48-42z']],
      ['Three bouncy antennae with bobbles on top.', ['M72 40L58 18M100 34V12M128 40l14-22', ring(56, 15, 5), ring(100, 10, 5), ring(144, 15, 5)]],
      ['Three bright eyes and a big goofy grin!', [ring(74, 70, 9), ring(100, 62, 10), ring(126, 70, 9), dot(74, 70, 3.5), dot(100, 62, 4), dot(126, 70, 3.5), 'M78 92q22 14 44 0']],
      ['A neat little spacesuit tummy with a star.', ['M76 112q-12 24-6 48h60q6-24-6-48', star(100, 136, 10)]],
      ['Four wiggly arms waving, and two little feet.', ['M70 124q-24-6-32-24M130 124q24-6 32-24', 'M82 160v22H68q0-8 14-8M118 160v22h14q0-8-14-8']],
      ['Little space planets and stars around your friend.', [ring(28, 148, 10), 'M14 148q14 8 28 0', star(170, 148, 8), star(28, 42, 7), star(172, 42, 7)]],
    ],
  },
  {
    name: 'Flying saucer',
    steps: [
      ['A clear glass dome right on top.', ['M62 92q0-48 38-48t38 48']],
      ['A wide flat saucer disc wrapping around it.', ['M18 106q82-28 164 0-82 28-164 0z']],
      ['A chunky rounded bottom underneath the saucer.', ['M44 116q56 24 112 0']],
      ['A row of glowing lights around the rim.', [ring(44, 106, 6), ring(72, 111, 6), ring(100, 113, 6), ring(128, 111, 6), ring(156, 106, 6)]],
      ['A tiny alien peeking out of the dome!', [ring(100, 74, 14, 12), dot(94, 72, 2.5), dot(106, 72, 2.5), 'M95 80q5 4 10 0', 'M92 62l-6-10M108 62l6-10']],
      ['A bright space beam shining down, and stars!', ['M78 128L56 184M122 128l22 56M72 152q28 8 56 0M64 172q36 10 72 0', star(28, 40, 9), star(170, 44, 9), star(174, 152, 7)]],
    ],
  },
  {
    name: 'Saturn',
    steps: [
      ['A big round circle for the planet.', [ring(100, 100, 48)]],
      ['A wide sweeping ring swooping across the front.', ['M52 104q-44 20-34 32 14 16 88-10 74-26 76-46 2-12-34-10']],
      ['An inner edge for the ring so it looks flat and wide.', ['M46 116q56-8 112-30', 'M14 134q92-14 168-54']],
      ['Swirly stripy clouds across the planet.', ['M58 78q42-12 82-12M54 96q44-12 92-14M66 132q38-8 66-16']],
      ['Two tiny moons orbiting nearby.', [ring(34, 48, 11), ring(164, 154, 9), dot(30, 45, 2.5), dot(38, 52, 2)]],
      ['Lots of twinkling stars in deep space.', [star(160, 36, 11), star(40, 162, 9), star(98, 22, 7), star(178, 118, 6), dot(22, 90, 2.5), dot(134, 174, 2.5)]],
    ],
  },
  {
    name: 'Moon',
    steps: [
      ['A big sweeping C curve for the outside of the moon.', ['M126 30a72 72 0 1 0 0 140']],
      ['Curve back inside to make a cosy crescent.', ['M126 30q-44 26-44 70t44 70']],
      ['A sleepy closed eye and a gentle smile.', ['M66 96q8 8 16 0M66 98l-3 4M74 100v4M82 98l3 4', 'M76 116q10 6 18-2']],
      ['Round moon craters on its cheek.', [ring(48, 72, 7), ring(50, 128, 9), ring(70, 148, 5), ring(66, 52, 5)]],
      ['A cosy stripy nightcap perched on top!', ['M102 36q16-24 44-18 14 6 22 24l-26 2q-6-10-16-8', ring(172, 46, 7), 'M116 24q10 4 14 14M134 22q8 6 10 18']],
      ['A shiny star hanging on a thread, and little stars around.', ['M126 30v52', star(126, 94, 14), star(162, 136, 9), star(156, 86, 6), star(30, 38, 8)]],
    ],
  },
  {
    name: 'Shooting star',
    steps: [
      ['A big chunky star leaning forward as it zooms!', [star(138, 82, 46, 0.48)]],
      ['Two happy eyes and a cheerful grin inside.', [dot(128, 78, 3.5), dot(148, 78, 3.5), 'M130 90q8 8 16 0', ring(120, 86, 4, 2.5), ring(156, 86, 4, 2.5)]],
      ['Three long swooshy ribbons trailing behind.', ['M96 92Q56 106 16 144', 'M106 112Q68 128 32 168', 'M118 126Q86 148 56 180']],
      ['Two smaller stars zooming along in its wake.', [star(66, 96, 12), star(34, 118, 8)]],
      ['Little sparkles popping off the tail.', [star(102, 166, 9), star(170, 146, 8), star(88, 44, 7)]],
      ['Tiny dots of stardust all across the sky.', [dot(28, 76, 3), dot(52, 152, 3), dot(86, 134, 2.5), dot(168, 34, 3), dot(182, 108, 2.5), dot(134, 164, 2.5)]],
    ],
  },
  {
    name: 'Telescope',
    steps: [
      ['A long slanting tube, wider at the star-watching end.', ['M52 106L144 46l18 28-92 52z']],
      ['A shiny lens rim at the front, and an eyepiece at the back.', ['M142 42l22 34-8 5-22-34z', 'M52 106l-18 10 8 14 18-10']],
      ['A tiny finder scope sitting on top.', ['M94 78l-6-10 34-22 6 10', 'M104 70v-8M118 62v-8']],
      ['A round hinge in the middle, and three tall tripod legs.', [ring(102, 108, 10), 'M96 116L62 184M102 118v66M108 116l34 68']],
      ['Little feet on the legs and stripes on the tube.', ['M54 184h16M94 184h16M134 184h16', 'M76 92l12 20M116 64l14 24']],
      ['The moon and stars you are looking at!', ['M174 16a14 14 0 1 0 6 24 12 12 0 0 1-6-24', star(36, 44, 10), star(76, 30, 7), star(178, 108, 8)]],
    ],
  },
  {
    name: 'Space rover',
    steps: [
      ['A sturdy boxy body for the moon buggy.', ['M56 96h88v40H56z']],
      ['Three big knobby wheels lined up underneath.', [ring(66, 148, 16), ring(102, 148, 16), ring(138, 148, 16), ring(66, 148, 6), ring(102, 148, 6), ring(138, 148, 6)]],
      ['A long neck and a camera head looking around.', ['M126 96V64M112 46h32v20h-32z', ring(128, 56, 6), dot(128, 56, 2)]],
      ['A satellite dish on top to phone home.', ['M78 96V78', 'M62 66q16 20 32 0', 'M78 76V62', dot(78, 60, 3)]],
      ['Solar panels with grid lines on its side.', ['M20 104h36v24H20zM32 104v24M44 104v24M20 116h36', 'M70 106h48v18H70z']],
      ['Bumpy moon craters, a little flag and stars.', ['M8 168q92-8 184 0', ring(38, 180, 14, 5), ring(164, 180, 12, 4), 'M172 164v-44l18 8-18 8', star(36, 38, 8), star(168, 38, 9)]],
    ],
  },

  // ---- Out in nature (8 new)
  {
    name: 'Sunflower',
    steps: [
      ['A big round middle for all the seeds.', [ring(100, 72, 28)]],
      ['Pointy petals all the way round, like sunbeams.', ['M90 46Q100 10 110 46', 'M90 98q10 36 20 0', 'M74 62q-36 10 0 20', 'M126 62q36 10 0 20', 'M78 52Q52 24 88 46', 'M122 52q26-28-10-6', 'M78 92q-26 28 10 6', 'M122 92q26 28-10 6']],
      ['Extra petals peeking out in the gaps.', ['M68 54q-24-6-6 14M132 54q24-6 6 14M68 90q-24 6-6-14M132 90q24 6 6-14']],
      ['Criss-cross lines for the seeds in the middle.', ['M80 58l28 28M92 48l30 30M76 74l24 24M120 58L92 86M108 48L78 78M124 74l-24 24']],
      ['A tall strong stem going down to the ground.', ['M96 110v76M104 110v76', 'M30 186h140']],
      ['Two big leafy leaves, and a tiny visiting bee.', ['M96 154q-36-22-46 0 14 24 46 8M104 140q36-22 46 0-14 24-46 8', ring(166, 40, 8, 6), 'M164 34q-6-10 4-10 6 0 4 10']],
    ],
  },
  {
    name: 'Toadstool',
    steps: [
      ['A wide domed cap, like a cosy umbrella.', ['M28 108q4-68 72-68t72 68q-72 18-144 0z']],
      ['A chunky curved stalk underneath.', ['M80 114q-8 34-12 68h64q-4-34-12-68']],
      ['Big round spots all over the cap.', [ring(66, 74, 11), ring(104, 58, 12), ring(138, 78, 10), ring(96, 92, 9), ring(48, 96, 7), ring(152, 98, 6)]],
      ['Little gill lines tucked under the rim.', ['M44 112l6-8M62 115l4-9M138 115l-4-9M156 112l-6-8']],
      ['A baby toadstool growing right beside it!', ['M138 148q2-24 24-24t24 24q-24 8-48 0z', 'M154 152v30h16v-30', ring(162, 134, 4), ring(150, 142, 3), ring(174, 142, 3)]],
      ['Tufts of grass and a little spiral snail friend.', ['M18 182h168M30 182l-6-16 10 10 4-18 6 24M124 182l4-14 6 10 6-14', ring(44, 166, 8), 'M44 166q4-4 4 2-4 4-8 0']],
    ],
  },
  {
    name: 'Rainbow',
    steps: [
      ['Two big fluffy clouds down near the bottom.', ['M16 154q-6-18 12-22 10-16 28-6 18-4 20 14 14 6 8 22H22q-14-2-6-8z', 'M122 154q-6-18 12-22 10-16 28-6 18-4 20 14 14 6 8 22h-62q-14-2-6-8z']],
      ['A huge outer arch stretching from cloud to cloud.', ['M26 130a76 76 0 0 1 148 0']],
      ['Two more rainbow stripes tucked inside.', ['M40 130a62 62 0 0 1 120 0', 'M54 130a48 48 0 0 1 92 0']],
      ['Two last stripes right in the middle.', ['M68 130a34 34 0 0 1 64 0', 'M82 130a20 20 0 0 1 36 0']],
      ['Happy little faces on both fluffy clouds.', [dot(38, 144, 2.5), dot(56, 144, 2.5), 'M42 150q5 5 10 0', dot(144, 144, 2.5), dot(162, 144, 2.5), 'M148 150q5 5 10 0']],
      ['A peeking sun and twinkling stars up top.', [ring(168, 36, 14), 'M168 14v-6M168 58v6M146 36h-6M190 36h6M152 20l-4-4M184 52l4 4', star(32, 42, 10), star(98, 22, 8), star(58, 26, 6)]],
    ],
  },
  {
    name: 'Cactus',
    steps: [
      ['A chunky plant pot at the bottom with a thick rim.', ['M54 134h92v14H54z', 'M62 148l10 38h56l10-38']],
      ['A tall round cactus standing straight up in the pot.', ['M82 134V54q0-20 18-20t18 20v80']],
      ['One funny arm waving on the left.', ['M82 106H58q-14 0-14-14V72q0-10 10-10t10 10v16h18']],
      ['Another arm waving higher on the right.', ['M118 94h24q14 0 14-14V60q0-10-10-10t-10 10v16h-18']],
      ['A pretty flower blooming right on top!', [ring(100, 26, 6), 'M94 24q-12-10-2-16 8 0 8 10M106 24q12-10 2-16-8 0-8 10M92 32q-12 4-8-8M108 32q12 4 8-8']],
      ['Rib lines, tiny prickles and a smiling face on the pot.', ['M94 42v92M106 42v92', 'M78 60l-6-4M78 78l-6 0M122 52l6-4M122 72l6 0M44 74l-6 0M156 64l6 0', dot(88, 166, 3), dot(112, 166, 3), 'M92 174q8 6 16 0']],
    ],
  },
  {
    name: 'Lighthouse',
    steps: [
      ['A bumpy rocky island at the bottom.', ['M18 176q20-24 52-18 32-12 64 0 32-6 48 18z']],
      ['A tall tower getting narrower towards the top.', ['M74 160L84 64h32l10 96']],
      ['A balcony walkway and a shiny glass lantern room.', ['M74 64h52v8H74z', 'M84 64V40h32v24']],
      ['A pointy dome roof with a little spike on top.', ['M78 40q22-24 44 0z', 'M100 22V10']],
      ['Bold stripes, a tiny arched door and little windows.', ['M81 90h38M78 118h44M75 144h50', 'M92 160v-18q0-8 8-8t8 8v18', 'M96 74h8v10h-8zM96 102h8v10h-8z']],
      ['Bright beams of light shining out, and ocean waves!', ['M84 46L18 28M84 58L18 76M116 46l66-18M116 58l66 18', 'M6 184q16-10 32 0 16-10 32 0 16-10 32 0 16-10 32 0 16-10 32 0 16-10 28 0']],
    ],
  },
  {
    name: 'Volcano',
    steps: [
      ['A wide steep mountain with a flat dip at the top.', ['M18 178L76 86q24 10 48 0l58 92z']],
      ['Gooey runny lava dripping down from the crater.', ['M76 86q10 24 16 14 8 36 16 14 8 24 16-28']],
      ['A giant billowing cloud of smoke puffing out!', ['M78 78q-20-6-18-24 4-16 20-16 8-18 28-14 20-4 26 14 18 4 14 22-4 16-22 18']],
      ['Flying lava rocks and sparks popping out.', ['M86 80q-16-24-38-18M114 80q16-24 38-18', ring(40, 66, 5), ring(160, 66, 5), ring(54, 42, 4), ring(148, 42, 4)]],
      ['Craggy lines on the mountainside.', ['M60 124l12 22M138 122l-14 24M94 144l6 20']],
      ['Two tiny palm trees watching safely from below.', ['M26 178q-4-16-10-26M16 152q-10-4-12 6M16 152q8-6 14 2M16 152q2-12 10-10', 'M174 178q4-16 10-26M184 152q10-4 12 6M184 152q-8-6-14 2M184 152q-2-12-10-10']],
    ],
  },
  {
    name: 'Tulip',
    steps: [
      ['A smooth U-shaped cup for the flower.', ['M62 66q0 48 38 48t38-48']],
      ['A pointy middle petal rising up inside.', ['M74 66q14-24 26-34 12 10 26 34']],
      ['Two curving side petals hugging it.', ['M62 66q4-20 18-30 8 16 20 34', 'M138 66q-4-20-18-30-8 16-20 34']],
      ['A tall graceful stem going straight down.', ['M96 114v72M104 114v72']],
      ['Two big sweeping leaves curving up from the bottom.', ['M96 184q-42-22-44-66 26 16 44 48', 'M104 184q42-22 44-66-26 16-44 48']],
      ['Grass at the bottom and a tiny butterfly visiting.', ['M28 186h144M42 186l-4-10M158 186l4-10', 'M158 46q-14-14-16 2 2 10 16 4M158 46q14-14 16 2-2 10-16 4M158 40v14']],
    ],
  },
  {
    name: 'Tent',
    steps: [
      ['A big neat triangle for the front of the tent.', ['M30 156L84 62l54 94z']],
      ['A slanting side wall stretching back.', ['M84 62h54l44 82-44 12']],
      ['An open triangle doorway, with the flaps rolled back.', ['M62 156l22-48 22 48', 'M62 156q-8-22 10-40M106 156q8-22-10-40']],
      ['Guy ropes and pegs keeping it steady.', ['M84 62V48M30 156l-18 6M12 156v10M182 144l12 6M194 144v10']],
      ['A cosy crackling campfire in front.', ['M122 174l24-8M122 166l24 8', 'M134 166q-10-10-2-24 6 8 8-4 8 10 4 28z']],
      ['Pine trees, stars and a crescent moon overhead.', ['M24 134l12-26 12 26zM26 116l10-22 10 22z', 'M156 114l12-28 12 28zM158 96l10-22 10 22z', 'M158 24a12 12 0 1 0 6 20 10 10 0 0 1-6-20', star(44, 34, 8), star(108, 28, 7)]],
    ],
  },

  // ---- Yummy things (8 new)
  {
    name: 'Cupcake',
    steps: [
      ['A paper cup at the bottom, narrower at the base.', ['M54 106h92l-12 76H66z']],
      ['Crinkly lines going down the paper case.', ['M72 106l6 76M90 106l2 76M110 106l-2 76M128 106l-6 76']],
      ['A fluffy cloud of icing puffing over the rim.', ['M44 106q-6-24 16-28 16-14 40-12 24-2 40 12 22 4 16 28z']],
      ['A tall curly swirl of icing right on top!', ['M60 78q6-26 40-26t40 26', 'M76 56q12-20 24-26 12 6 24 26']],
      ['A shiny cherry perched on the very peak.', [ring(100, 22, 10), 'M102 12q6-8 16-6']],
      ['Lots of sprinkles and little floating hearts.', ['M68 92l8 4M90 88l6-5M112 94l8-2M130 90l6 5M84 68l8 3M108 66l-6 5', 'M32 54q-6-8-12 0 0 8 12 14 12-6 12-14-6-8-12 0z', 'M170 62q-5-6-10 0 0 6 10 12 10-6 10-12-5-6-10 0z']],
    ],
  },
  {
    name: 'Pizza',
    steps: [
      ['A giant triangle slice, pointing down.', ['M42 54q58-20 116 0L100 186z']],
      ['A puffy golden crust along the top.', ['M36 52q64-24 128 0 6 14-6 18-58-20-116 0-12-4-6-18z']],
      ['A wavy edge of stretchy melted cheese.', ['M50 74q12 12 24 2 14 12 26 2 12 12 26 2 12 10 24-2']],
      ['Big round slices of pepperoni.', [ring(84, 96, 11), ring(118, 92, 11), ring(100, 126, 11), ring(96, 156, 8)]],
      ['Little mushrooms and rings of olive.', [ring(74, 122, 5), ring(120, 122, 5), 'M96 78q8-10 16 0h-5v8h-6v-8z', 'M108 144q6-8 12 0h-4v6h-4v-6z']],
      ['Wiggly steam lines — careful, it is hot!', ['M68 24q-6-8 0-16M100 20q-6-8 0-16M132 24q-6-8 0-16']],
    ],
  },
  {
    name: 'Birthday cake',
    steps: [
      ['A big wide rectangle for the bottom cake layer.', ['M34 124h132v58H34z']],
      ['A slightly smaller cake layer stacked on top.', ['M54 78h92v46H54z']],
      ['Drippy wavy icing along both layers.', ['M54 92q11 12 23 0 11 12 23 0 11 12 23 0 11 12 23 0', 'M34 140q11 12 22 0 11 12 22 0 11 12 22 0 11 12 22 0 11 12 22 0 11 12 22 0']],
      ['Three tall birthday candles on top.', ['M74 78V44h10v34M95 78V38h10v40M116 78V44h10v34']],
      ['Bright flickering flames! Make a wish.', ['M79 42q-6-10 0-18 6 8 0 18z', 'M100 36q-6-10 0-18 6 8 0 18z', 'M121 42q-6-10 0-18 6 8 0 18z']],
      ['Dots, stripes, and party sparkles all around.', [dot(52, 162, 4), dot(76, 162, 4), dot(100, 162, 4), dot(124, 162, 4), dot(148, 162, 4), 'M74 56l10 6M95 52l10 6M116 56l10 6', star(32, 48, 9), star(168, 48, 9), 'M22 182h156']],
    ],
  },
  {
    name: 'Donut',
    steps: [
      ['One big round circle.', [ring(100, 102, 68)]],
      ['A smaller round circle right in the middle for the hole.', [ring(100, 102, 24)]],
      ['Wavy drippy frosting all the way round the outside.', ['M38 92q8 14 20 8 10 14 22 4', 'M120 104q12 10 22-4 12 6 20-8', 'M46 138q14-10 26 2 14-12 28 0 14-12 28 0 12-12 26-2']],
      ['A shiny highlight curving along the top.', ['M62 56q38-18 76 0']],
      ['Lots of cheerful sprinkles scattered on the icing.', ['M62 78l10 4M86 58l4 10M116 56l-6 9M138 76l-10 4M52 114l10-3M140 116l8 5M84 148l10-3M116 146l8 6M100 44h10']],
      ['A few happy stars — it looks too good to eat!', [star(26, 36, 9), star(174, 42, 8), star(170, 166, 9), star(30, 164, 7)]],
    ],
  },
  {
    name: 'Strawberry',
    steps: [
      ['A plump heart shape, rounded at the bottom.', ['M100 178q-54-22-56-84 0-34 32-36 16 0 24 10 8-10 24-10 32 2 32 36-2 62-56 84z']],
      ['A leafy star-shaped crown on top.', ['M60 64l18-16 12 12 10-18 10 18 12-12 18 16-24 10-16-8-16 8z']],
      ['A little curvy stalk sticking up.', ['M96 48q2-20 14-26M104 48q2-14 10-20']],
      ['Rows of tiny seeds across the berry.', ['M68 94v6M90 92v6M110 92v6M132 94v6', 'M76 118v6M100 116v6M124 118v6', 'M86 142v6M114 142v6M100 160v6']],
      ['A shiny curve so it looks juicy and ripe.', ['M58 94q2 24 14 40']],
      ['A pretty little strawberry blossom beside it.', [ring(162, 146, 6), ring(162, 134, 7), ring(173, 142, 7), ring(169, 155, 7), ring(155, 155, 7), ring(151, 142, 7)]],
    ],
  },
  {
    name: 'Watermelon',
    steps: [
      ['A straight line across, and a big half-circle underneath.', ['M22 78h156a78 78 0 0 1-156 0z']],
      ['A curved stripe near the bottom for the green rind.', ['M32 78a68 68 0 0 0 136 0']],
      ['One more thin stripe just inside it.', ['M40 78a60 60 0 0 0 120 0']],
      ['Teardrop seeds arranged in a big smile.', ['M66 96q-4 10 0 12 4-2 0-12z', 'M84 110q-4 10 0 12 4-2 0-12z', 'M104 114q-4 10 0 12 4-2 0-12z', 'M124 106q-4 10 0 12 4-2 0-12z', 'M138 92q-4 10 0 12 4-2 0-12z']],
      ['A cheeky bite mark on top — somebody got hungry!', ['M126 78q8 12 18 6 6 10 18 2']],
      ['Juicy drips and a happy little sun.', ['M54 166q-6 12 0 16 6-4 0-16z', 'M146 164q-6 12 0 16 6-4 0-16z', star(34, 38, 8), star(168, 38, 9)]],
    ],
  },
  {
    name: 'Teapot',
    steps: [
      ['A big cosy round belly, flat on the bottom.', ['M52 166q-16-24-10-58 8-34 58-34t58 34q6 34-10 58z']],
      ['A snug curved lid with a little round knob on top.', ['M64 74q36-22 72 0z', ring(100, 46, 8)]],
      ['A curly spout on the left, ready to pour.', ['M44 128q-24-6-26-34-2-12 12-10-6 14 14 20', 'M48 106q-14-6-18-22']],
      ['A big round handle on the right.', ['M156 96q30-4 28 24-2 26-28 24', 'M158 106q16-2 14 14-2 14-14 14']],
      ['A sweet flower painted right on the middle.', [ring(100, 122, 7), ring(100, 108, 7), ring(113, 118, 7), ring(108, 133, 7), ring(92, 133, 7), ring(87, 118, 7)]],
      ['Curly wisps of warm steam rising from the spout.', ['M20 74q-8-14 4-24 8-10-2-20', 'M32 68q-6-10 4-18 6-8-2-16', 'M36 166h128']],
    ],
  },
  {
    name: 'Pineapple',
    steps: [
      ['A tall plump oval for the pineapple.', [ring(100, 124, 44, 58)]],
      ['A tall spiky leaf right at the top.', ['M90 68Q100 18 110 68']],
      ['More spiky leaves fanning out on both sides.', ['M82 70Q64 26 56 44q14 14 20 28', 'M118 70q18-44 26-26-14 14-20 28', 'M70 76Q46 56 42 70q18 4 28 10', 'M130 76q24-20 28-6-18 4-28 10']],
      ['Slanting lines going one way across the belly.', ['M64 96l56 76M78 76l62 82M102 68l42 56M58 126l38 52']],
      ['Slanting lines going the other way to make diamonds!', ['M136 96l-56 76M122 76l-62 82M98 68l-42 56M142 126l-38 52']],
      ['Little smiles inside the diamonds, and sunny sparkles.', ['M94 104q6 4 12 0M76 124q6 4 12 0M112 124q6 4 12 0M94 144q6 4 12 0', star(34, 34, 8), star(166, 36, 9)]],
    ],
  },

  // ---- Seasons & cosy (9 new)
  {
    name: 'Snowman',
    steps: [
      ['A big round snowball at the bottom.', [ring(100, 150, 38, 34)]],
      ['A medium snowball stacked on top.', [ring(100, 102, 28, 25)]],
      ['A smaller snowball for his head.', [ring(100, 62, 20)]],
      ['A pointy carrot nose, coal eyes and a pebbled smile.', [dot(92, 58, 3), dot(108, 58, 3), 'M100 64l24 4-24 6z', dot(90, 72, 1.5), dot(95, 75, 1.5), dot(101, 75, 1.5), dot(106, 72, 1.5)]],
      ['A cosy top hat, a scarf and coal buttons.', ['M74 44h52M82 44V20h36v24', 'M80 80q20 8 40 0v8q-20 8-40 0zM112 86l8 26 10-4-8-24', dot(100, 102, 3), dot(100, 116, 3), dot(100, 138, 3)]],
      ['Twiggy stick arms and snowflakes drifting down.', ['M72 98L38 82M48 87l-6-12M46 86l-12 4', 'M128 98l34-16M152 87l6-12M154 86l12 4', 'M24 38h16M32 30v16M162 42h16M170 34v16M26 134h12M32 128v12', 'M16 184h168']],
    ],
  },
  {
    name: 'Pumpkin',
    steps: [
      ['A plump tall oval right in the middle.', [ring(100, 118, 28, 56)]],
      ['Two big curved cheeks hugging both sides.', ['M82 66q-44-4-44 52t44 52', 'M118 66q44-4 44 52t-44 52']],
      ['Outer curves to make it nice and wide.', ['M54 78q-28 8-28 40t28 40', 'M146 78q28 8 28 40t-28 40']],
      ['A thick curvy stalk and a twirly vine on top.', ['M92 62q-2-24 14-34 8 6 4 34', 'M108 54q16-14 26-2 6 10-6 12-8-2-4-10']],
      ['Triangle eyes, a triangle nose and a toothy grin!', ['M64 106l14-20 14 20zM108 106l14-20 14 20zM94 120l6-10 6 10z', 'M58 134q42 28 84 0-10 10-20 8v-8h-12v10q-10 2-20 0v-10H78v8q-10 2-20-8z']],
      ['Two autumn leaves tumbling nearby.', ['M26 44q14-14 20 2-6 14-20-2zM26 44l14-2', 'M164 46q14-12 18 4-8 14-18-4zM164 46l12 2']],
    ],
  },
  {
    name: 'Umbrella',
    steps: [
      ['A wide round dome, like half a giant orange.', ['M24 104a76 68 0 0 1 152 0']],
      ['A scalloped, bouncy bottom edge.', ['M24 104q19-16 38 0 19-16 38 0 19-16 38 0 19-16 38 0']],
      ['Curved ribs running from the point down to each dip.', ['M100 36V22', 'M100 36q-26 30-38 68M100 36v68M100 36q26 30 38 68']],
      ['A long straight handle with a J-hook at the bottom.', ['M97 104v62q0 18-16 18-14 0-14-14h6q0 8 8 8 10 0 10-12v-62']],
      ['Slanting raindrops falling all around.', ['M34 26l-6 14M60 18l-6 14M144 18l-6 14M172 28l-6 14', 'M28 134l-6 14M164 132l-6 14M144 152l-6 14']],
      ['A splashy puddle down at the bottom.', ['M32 184q68 12 136 0', 'M132 178q14-8 28 0-14 8-28 0z']],
    ],
  },
  {
    name: 'Kite',
    steps: [
      ['A crisp diamond tilting happily in the wind.', ['M104 20l54 52-64 74-42-64z']],
      ['Two straight cross-sticks meeting in the middle.', ['M104 20L94 146M52 82l106-10']],
      ['A cheerful smiling face right on the kite.', [dot(88, 66, 3.5), dot(114, 64, 3.5), 'M92 80q10 8 20-2']],
      ['A long swooping string tail blowing behind.', ['M94 146q-12 24 16 30 28 6 46-12 16-14 26-2']],
      ['Two cute ribbon bows tied along the tail.', ['M114 176l-10-10 4 16zM114 176l10 10-4-16z', 'M158 164l-8-10 14-2zM158 164l8 10-14 2z']],
      ['Fluffy clouds and curly gusts of wind.', ['M18 46q-6-10 6-12 6-8 16-2 10-2 10 8 6 6-4 10H22z', 'M14 120q22 0 28-10 4-10-8-8-8 2-4 10', 'M150 34q20 0 26-10 4-8-6-8']],
    ],
  },
  {
    name: 'Mittens',
    steps: [
      ['A cosy rounded mitten on the left.', ['M36 138V82q0-34 26-34t26 34v56z']],
      ['Its matching twin mitten on the right.', ['M112 138V82q0-34 26-34t26 34v56z']],
      ['A thumb sticking out from each mitten.', ['M88 98q16-10 18 6 0 16-18 16', 'M112 98q-16-10-18 6 0 16 18 16']],
      ['Fluffy ribbed cuffs along both wrists.', ['M30 138h64v22H30zM42 138v22M56 138v22M70 138v22M84 138v22', 'M106 138h64v22h-64zM118 138v22M132 138v22M146 138v22M160 138v22']],
      ['Zigzag winter patterns and tiny snowflakes on the front.', ['M36 122l10-10 10 10 10-10 10 10 12-10', 'M112 122l10-10 10 10 10-10 10 10 12-10', 'M62 72v18M53 81h18M138 72v18M129 81h18']],
      ['A curly string joining them so they never get lost!', ['M62 160q38 30 76 0', star(100, 26, 9), dot(26, 36, 3), dot(174, 38, 3)]],
    ],
  },
  {
    name: 'Gingerbread',
    steps: [
      ['A round cookie head.', [ring(100, 56, 26)]],
      ['Two puffy arms stretching wide for a hug.', ['M78 76H36q-12 0-12 12t12 12h30', 'M122 76h42q12 0 12 12t-12 12h-30']],
      ['A plump cookie body and two stubby legs.', ['M66 100v40l-14 32q-4 12 10 14t18-10l12-22h16l12 22q6 12 18 10t10-14l-14-32v-40']],
      ['Two icing eyes, rosy cheeks and a sweet smile.', [dot(90, 52, 3.5), dot(110, 52, 3.5), 'M88 64q12 10 24 0', ring(82, 60, 4, 2.5), ring(118, 60, 4, 2.5)]],
      ['A neat bow tie and three gumdrop buttons.', ['M100 84l-12-7v14zM100 84l12-7v14z', ring(100, 104, 6), ring(100, 122, 6), ring(100, 140, 6)]],
      ['Squiggly icing on its cuffs and ankles, and sparkles!', ['M44 76q-4 6 0 12-4 6 0 12M156 76q4 6 0 12 4 6 0 12', 'M58 160q8 4 16-2M126 158q8 6 16 2', star(34, 34, 9), star(166, 36, 9)]],
    ],
  },
  {
    name: 'Igloo',
    steps: [
      ['A big round dome of packed snow.', ['M22 158a78 78 0 0 1 156 0z']],
      ['A cosy arched tunnel doorway sticking out.', ['M118 158v-28q0-24 22-24t22 24v28', 'M126 158v-24q0-14 14-14t14 14v24']],
      ['Curved horizontal rows of ice blocks.', ['M28 134h90M38 110h86M56 88h88']],
      ['Vertical lines between the blocks, like brickwork.', ['M58 158v-24M94 158v-24M46 134v-24M80 134v-24M112 134v-24M68 110V88M102 110V88M132 110V88M88 88V80']],
      ['Snowy hills underneath and little icicles.', ['M6 158q94 10 188 0', 'M130 108l3 8 3-8M146 108l3 8 3-8']],
      ['Twinkling northern stars and falling snowflakes.', [star(36, 36, 10), star(164, 40, 9), 'M92 32h16M100 24v16M95 27l10 10M105 27l-10 10', dot(62, 54, 2.5), dot(142, 60, 2.5)]],
    ],
  },
  {
    name: 'Sun',
    steps: [
      ['A big warm round circle right in the middle.', [ring(100, 100, 46)]],
      ['Two twinkly eyes and a giant sunny smile.', [dot(84, 92, 4.5), dot(116, 92, 4.5), 'M80 110q20 18 40 0', ring(72, 106, 6, 4), ring(128, 106, 6, 4)]],
      ['Four big triangle sunbeams at the top, bottom and sides.', ['M88 50L100 16l12 34', 'M88 150l12 34 12-34', 'M50 88L16 100l34 12', 'M150 88l34 12-34 12']],
      ['Four more diagonal sunbeams in the corners.', ['M60 72L38 38l34 22', 'M140 72l22-34-34 22', 'M60 128l-22 34 34-22', 'M140 128l22 34-34-22']],
      ['Shorter little rays peeking out in between.', ['M78 52l-6-16M122 52l6-16M78 148l-6 16M122 148l6 16M52 78l-16-6M148 78l16-6M52 122l-16 6M148 122l16 6']],
      ['Two tiny drifting clouds enjoying the sunshine.', ['M12 174q-6-10 6-12 6-8 16-2 10-2 10 8 6 6-4 10H16z', 'M148 174q-6-10 6-12 6-8 16-2 10-2 10 8 6 6-4 10h-24z']],
    ],
  },
  {
    name: 'Sandcastle',
    steps: [
      ['A wide sandy wall in the middle.', ['M48 112h104v64H48z']],
      ['Two chunky towers on the sides, and a taller one in the middle.', ['M26 88h32v88H26zM142 88h32v88h-32z', 'M78 64h44v48H78z']],
      ['Bumpy battlements along the top of every tower.', ['M26 88V78h8v10M40 88V78h8v10M52 88V78h6v10', 'M142 88V78h6v10M152 88V78h8v10M166 88V78h8v10', 'M78 64V54h10v10M95 64V54h10v10M112 64V54h10v10']],
      ['An arched doorway and tiny windows.', ['M86 176v-26q0-14 14-14t14 14v26', 'M38 106h8v14h-8zM154 106h8v14h-8zM96 80h8v14h-8z']],
      ['Little fluttering flags stuck into the sand.', ['M42 78V58l14 5-14 5M100 54V32l16 6-16 6M158 78V58l14 5-14 5']],
      ['A sandy beach, a bucket and a little seashell.', ['M10 176q90 12 180 0', 'M14 150h18l-2 22H16zM14 150q9-10 18 0', 'M176 174q0-12 10-12t10 12zM186 162v12']],
    ],
  },
];
