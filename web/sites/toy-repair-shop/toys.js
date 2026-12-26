// 16 beloved broken toys, 6 workbench tools, and bespoke Canvas 2D toy art.

export const TOOLS = [
  { id: 'needle', name: 'Needle & Thread', desc: 'Stitch torn fabric & loose buttons', color: '#d94f7a', sfx: 'stitch', icon: 'N' },
  { id: 'glue', name: 'Wood Glue', desc: 'Bond cracked wood & porcelain', color: '#e6a23c', sfx: 'squish', icon: 'G' },
  { id: 'screw', name: 'Screwdriver', desc: 'Tighten wobbly wheels & joints', color: '#4589c8', sfx: 'gears', icon: 'S' },
  { id: 'oil', name: 'Brass Oil Can', desc: 'Quiet squeaks & free stiff springs', color: '#c97b32', sfx: 'splash', icon: 'O' },
  { id: 'paint', name: 'Paintbrush', desc: 'Touch up chipped colour & stripes', color: '#3ea868', sfx: 'brush', icon: 'P' },
  { id: 'polish', name: 'Polish Cloth', desc: 'Buff wood, tin & fluff till it gleams', color: '#8e62c9', sfx: 'sparkle', icon: 'C' },
];

export const TOOL_MAP = Object.fromEntries(TOOLS.map((t) => [t.id, t]));

export const TOYS = [
  {
    id: 'teddy', name: 'Barnaby the Teddy', owner: 'Milo', note: 'His button eye popped off and his tummy seam opened up!',
    testLine: 'Barnaby waves both paws and gives a warm squeaky hug!', testSfx: 'giggle', color: '#d9985a',
    steps: [
      { tool: 'needle', label: 'Sew on the missing button eye', x: 32, y: -62 },
      { tool: 'needle', label: 'Stitch the tummy seam neatly', x: 0, y: 24 },
      { tool: 'polish', label: 'Brush & fluff his cosy fur', x: -34, y: -12 },
    ],
  },
  {
    id: 'train', name: 'Whistle-Stop Engine', owner: 'Pippa', note: 'One red wheel is wobbly, the axle squeaks, and the boiler paint is chipped.',
    testLine: 'Chugga-chugga TOOT! The wooden train rolls smoothly across the bench!', testSfx: 'train-toot', color: '#d94a3d',
    steps: [
      { tool: 'screw', label: 'Tighten the wobbly front wheel', x: 64, y: 58 },
      { tool: 'oil', label: 'Oil the squeaky brass axle', x: -24, y: 58 },
      { tool: 'paint', label: 'Repaint the chipped red boiler', x: 12, y: -14 },
    ],
  },
  {
    id: 'duck', name: 'Squeaky Bath Duck', owner: 'Toby', note: 'His squeaker seam is split and his bright beak got scuffed in the tub.',
    testLine: 'SQUEAK-SQUEAK! The cheerful duck bobs and gleams!', testSfx: 'boing', color: '#f5c638',
    steps: [
      { tool: 'glue', label: 'Seal the cracked squeaker plug', x: -16, y: 54 },
      { tool: 'paint', label: 'Touch up the scuffed orange beak', x: 68, y: -30 },
      { tool: 'polish', label: 'Buff his sunny yellow feathers', x: -14, y: 4 },
    ],
  },
  {
    id: 'marionette', name: 'Pippin the Marionette', owner: 'Clara', note: 'His arm string snapped, his knee pin is loose, and his cheek paint flaked.',
    testLine: 'Pippin dances a joyful jig from his wooden crossbar!', testSfx: 'chime', color: '#4f7ec9',
    steps: [
      { tool: 'needle', label: 'Tie a fresh puppet arm string', x: 46, y: -42 },
      { tool: 'screw', label: 'Tighten the loose knee joint', x: -20, y: 54 },
      { tool: 'paint', label: 'Repaint his rosy painted smile', x: 0, y: -50 },
    ],
  },
  {
    id: 'robot', name: 'Clank the Porcelain Robot', owner: 'Sam', note: 'His chest plate cracked, his left shoulder is stiff, and his antenna wobbles.',
    testLine: 'BEEP-BOOP! Clank blinks his glowing chest lamp and salutes!', testSfx: 'power-up', color: '#6ba8c9',
    steps: [
      { tool: 'glue', label: 'Mend the cracked chest plate', x: 0, y: 12 },
      { tool: 'oil', label: 'Oil the stiff shoulder gear', x: -64, y: -6 },
      { tool: 'screw', label: 'Tighten the wobbly antenna bolt', x: 0, y: -96 },
    ],
  },
  {
    id: 'jackbox', name: 'Bouncy Jack-in-the-Box', owner: 'Nora', note: 'The side crank is jammed, the latch screw is loose, and the box stripes faded.',
    testLine: 'POP-BOING! The silly jester springs out with a chime!', testSfx: 'boing', color: '#d95776',
    steps: [
      { tool: 'oil', label: 'Oil the jammed crank spring', x: 76, y: 20 },
      { tool: 'screw', label: 'Tighten the brass lid latch', x: 0, y: -22 },
      { tool: 'paint', label: 'Paint fresh rainbow box stripes', x: -28, y: 36 },
    ],
  },
  {
    id: 'xylophone', name: 'Rainbow Xylophone', owner: 'Otis', note: 'The wooden frame cracked, a brass note peg came loose, and the bars are scratched.',
    testLine: 'DING-DONG-DING! Every rainbow bar rings crystal clear!', testSfx: 'chime', color: '#50b57c',
    steps: [
      { tool: 'glue', label: 'Glue the cracked wooden rail', x: -64, y: 44 },
      { tool: 'screw', label: 'Tighten the loose brass note peg', x: 38, y: -24 },
      { tool: 'paint', label: 'Restore the scratched rainbow bars', x: -8, y: 4 },
    ],
  },
  {
    id: 'rocket', name: 'Tin Star Rocket', owner: 'Juno', note: 'The wind-up key is stiff, a tail fin rattled loose, and the silver nose is dull.',
    testLine: 'WHOOSH! Sparks whirl as the tin rocket hums for liftoff!', testSfx: 'rocket', color: '#d9534f',
    steps: [
      { tool: 'oil', label: 'Oil the stiff wind-up key', x: 56, y: 12 },
      { tool: 'screw', label: 'Fasten the loose red tail fin', x: -56, y: 54 },
      { tool: 'polish', label: 'Polish the silver nose cone', x: 0, y: -64 },
    ],
  },
  {
    id: 'horse', name: 'Clover the Rocking Horse', owner: 'Wren', note: 'One curved wooden rocker split, the dappled spots faded, and the saddle is dusty.',
    testLine: 'Clippety-clop! Clover rocks back and forth with a gentle sway!', testSfx: 'bounce', color: '#c48752',
    steps: [
      { tool: 'glue', label: 'Bond the split wooden rocker', x: 42, y: 74 },
      { tool: 'paint', label: 'Paint bright red saddle trim', x: -4, y: -4 },
      { tool: 'polish', label: 'Wax & polish the maple wood', x: -44, y: -38 },
    ],
  },
  {
    id: 'bunny', name: 'Patchwork Velvet Bunny', owner: 'Lila', note: 'Her floppy ear ripped slightly, her ribbon bow came unstitched, and her coat is dusty.',
    testLine: 'Velvet Bunny wiggles her stitched ear and hops happily!', testSfx: 'bunny', color: '#e59fb7',
    steps: [
      { tool: 'needle', label: 'Stitch the torn floppy ear', x: -38, y: -66 },
      { tool: 'needle', label: 'Sew her polka-dot neck bow', x: 0, y: 12 },
      { tool: 'polish', label: 'Fluff up her patchwork coat', x: 24, y: 42 },
    ],
  },
  {
    id: 'top', name: 'Humming Spinning Top', owner: 'Ezra', note: 'The brass tip squeaks, the painted spiral chipped, and the tin rim needs a shine.',
    testLine: 'WHIRRR-HUM! The top spins in a dazzling rainbow blur!', testSfx: 'twinkle', color: '#45a3d9',
    steps: [
      { tool: 'oil', label: 'Oil the humming brass spindle', x: 0, y: 74 },
      { tool: 'paint', label: 'Repaint the starry blue spiral', x: -30, y: -4 },
      { tool: 'polish', label: 'Buff the brass spinning rim', x: 38, y: 12 },
    ],
  },
  {
    id: 'musicbox', name: 'Starlight Music Box', owner: 'Iris', note: 'The clockwork key sticks, the lid hinge came loose, and the mahogany lid is dull.',
    testLine: 'A sparkling lullaby chimes as the little brass star twirls!', testSfx: 'twinkle', color: '#8e57b5',
    steps: [
      { tool: 'oil', label: 'Oil the clockwork gear drum', x: 10, y: 24 },
      { tool: 'screw', label: 'Tighten the brass lid hinge', x: -58, y: -8 },
      { tool: 'polish', label: 'Polish the starry lacquer lid', x: 8, y: -56 },
    ],
  },
  {
    id: 'soldier', name: 'Captain Nutcracker', owner: 'Theo', note: 'His wooden arm came loose, his crimson tunic chipped, and his brass buckle tarnished.',
    testLine: 'TAP-TAP-MARCH! Captain Nutcracker salutes with a cheerful click!', testSfx: 'bell-bike', color: '#c93838',
    steps: [
      { tool: 'screw', label: 'Tighten the loose shoulder pin', x: 46, y: 8 },
      { tool: 'paint', label: 'Touch up the crimson tunic', x: -6, y: 26 },
      { tool: 'polish', label: 'Shine the brass belt buckle', x: 0, y: 54 },
    ],
  },
  {
    id: 'drum', name: 'Parade Snare Drum', owner: 'Maya', note: 'The wooden rim cracked, the drum cord loosened, and the zig-zag stripe scuffed.',
    testLine: 'RAT-A-TAT-TAT! The parade drum beats loud and proud!', testSfx: 'drum-roll', color: '#e08b36',
    steps: [
      { tool: 'glue', label: 'Glue the cracked wooden rim', x: -46, y: -26 },
      { tool: 'needle', label: 'Lace the loose drum tension cord', x: 44, y: 20 },
      { tool: 'paint', label: 'Paint crisp red-and-gold zigzags', x: 0, y: 18 },
    ],
  },
  {
    id: 'kaleido', name: 'Brass Kaleidoscope', owner: 'Finn', note: 'The wooden collar split, the turning ring is stiff, and the brass tube is smudged.',
    testLine: 'Sparkling jewel patterns tumble and shimmer inside the lens!', testSfx: 'magic', color: '#469c8f',
    steps: [
      { tool: 'glue', label: 'Mend the split brass collar', x: -56, y: -12 },
      { tool: 'oil', label: 'Oil the turning jewel wheel', x: 64, y: 10 },
      { tool: 'polish', label: 'Polish the gleaming brass barrel', x: 4, y: 0 },
    ],
  },
  {
    id: 'sailboat', name: 'Harbour Toy Sailboat', owner: 'Bram', note: 'The canvas sail tore, the wooden hull cracked, and the sea-blue stripe peeled off.',
    testLine: 'The little sailboat catches the breeze and bobs on imaginary waves!', testSfx: 'whoosh', color: '#3d7ec2',
    steps: [
      { tool: 'needle', label: 'Stitch the torn white sail', x: 24, y: -42 },
      { tool: 'glue', label: 'Seal the cracked cedar hull', x: -24, y: 50 },
      { tool: 'paint', label: 'Paint a crisp ocean-blue stripe', x: 24, y: 44 },
    ],
  },
];

// Draw any of the 16 toys centred at (0,0) in ~200x200 local units.
// `done` is boolean[3] indicating which repair steps are complete.
// `anim` is 0..1 joyful test animation progress (0 when idle).
export function drawToy(c, toy, done, t, anim = 0) {
  const fixedAll = done[0] && done[1] && done[2];
  const bounce = anim > 0 ? Math.sin(anim * Math.PI * 6) * 10 * anim : 0;
  const tilt = anim > 0 ? Math.sin(anim * Math.PI * 4) * 0.14 * anim : 0;

  c.save();
  c.translate(0, -Math.abs(bounce));
  c.rotate(tilt);

  // Soft shadow under toy
  c.fillStyle = 'rgba(42, 20, 8, 0.22)';
  c.beginPath();
  c.ellipse(0, 92 + Math.abs(bounce) * 0.5, 76, 14, 0, 0, Math.PI * 2);
  c.fill();

  const id = toy.id;

  if (id === 'teddy') {
    const fur = done[2] ? '#df9b58' : '#b88354';
    // Ears
    c.fillStyle = fur; c.strokeStyle = '#5c3314'; c.lineWidth = 3;
    for (const sx of [-42, 42]) {
      c.beginPath(); c.arc(sx, -78, 20, 0, 7); c.fill(); c.stroke();
      c.fillStyle = '#f7d1a8'; c.beginPath(); c.arc(sx, -78, 10, 0, 7); c.fill(); c.fillStyle = fur;
    }
    // Arms (wave during anim!)
    const wave = anim > 0 ? Math.sin(anim * Math.PI * 8) * 0.5 : 0;
    for (const s of [-1, 1]) {
      c.save(); c.translate(s * 54, 4); c.rotate(s * (0.4 + wave));
      c.fillStyle = fur; c.beginPath(); c.ellipse(0, 18, 17, 30, 0, 0, 7); c.fill(); c.stroke();
      c.restore();
    }
    // Legs
    for (const sx of [-32, 32]) {
      c.fillStyle = fur; c.beginPath(); c.ellipse(sx, 68, 22, 18, 0, 0, 7); c.fill(); c.stroke();
      c.fillStyle = '#f7d1a8'; c.beginPath(); c.ellipse(sx, 70, 11, 9, 0, 0, 7); c.fill();
    }
    // Body
    c.fillStyle = fur; c.beginPath(); c.ellipse(0, 26, 52, 54, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#f7d6b0'; c.beginPath(); c.ellipse(0, 30, 32, 34, 0, 0, 7); c.fill();
    // Tummy seam (torn vs stitched)
    if (!done[1]) {
      c.fillStyle = '#fff5e4';
      c.beginPath(); c.ellipse(0, 26, 12, 18, 0.2, 0, 7); c.fill();
      c.strokeStyle = '#733e1c'; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(-6, 10); c.lineTo(6, 42); c.stroke();
    } else {
      c.strokeStyle = '#d94f7a'; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(0, 10); c.lineTo(0, 42); c.stroke();
      for (let y = 14; y <= 38; y += 8) {
        c.beginPath(); c.moveTo(-7, y); c.lineTo(7, y); c.stroke();
      }
    }
    // Head
    c.fillStyle = fur; c.strokeStyle = '#5c3314'; c.lineWidth = 3;
    c.beginPath(); c.arc(0, -48, 46, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#fce3c5'; c.beginPath(); c.ellipse(0, -34, 21, 15, 0, 0, 7); c.fill();
    // Nose & smile
    c.fillStyle = '#47250e'; c.beginPath(); c.ellipse(0, -40, 7, 5, 0, 0, 7); c.fill();
    c.strokeStyle = '#47250e'; c.lineWidth = 2.6; c.lineCap = 'round';
    c.beginPath(); c.arc(0, -34, 9, 0.2, Math.PI - 0.2); c.stroke();
    // Left eye
    c.fillStyle = '#24140a'; c.beginPath(); c.arc(-18, -56, 6, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(-16, -58, 2, 0, 7); c.fill();
    // Right button eye (missing vs sewn)
    if (done[0]) {
      c.fillStyle = '#d94f7a'; c.strokeStyle = '#6e1b37'; c.lineWidth = 2;
      c.beginPath(); c.arc(20, -56, 8.5, 0, 7); c.fill(); c.stroke();
      c.strokeStyle = '#fff'; c.lineWidth = 1.8;
      c.beginPath(); c.moveTo(17, -59); c.lineTo(23, -53); c.moveTo(23, -59); c.lineTo(17, -53); c.stroke();
    } else {
      c.strokeStyle = '#6e4528'; c.lineWidth = 2; c.setLineDash([3, 3]);
      c.beginPath(); c.arc(20, -56, 8, 0, 7); c.stroke(); c.setLineDash([]);
    }
    if (!done[2]) drawDust(c, -26, -12);
  } else if (id === 'train') {
    const spin = anim > 0 ? anim * Math.PI * 10 : 0;
    // Steam puff during test!
    if (anim > 0) {
      for (let i = 0; i < 3; i++) {
        c.fillStyle = 'rgba(255,255,255,0.85)';
        c.beginPath(); c.arc(54 - i * 18, -74 - i * 16 - (anim * 22 % 18), 10 + i * 5, 0, 7); c.fill();
      }
    }
    // Cab
    c.fillStyle = '#3b6ea5'; c.strokeStyle = '#2d1c12'; c.lineWidth = 3;
    c.beginPath(); c.roundRect(-84, -58, 66, 98, 8); c.fill(); c.stroke();
    c.fillStyle = '#ffe99e'; c.fillRect(-70, -42, 38, 34);
    c.fillStyle = '#f2b838'; c.beginPath(); c.roundRect(-92, -68, 82, 14, 6); c.fill(); c.stroke();
    // Boiler
    c.fillStyle = done[2] ? '#d94a3d' : '#a85a50';
    c.beginPath(); c.roundRect(-18, -28, 98, 68, 12); c.fill(); c.stroke();
    if (!done[2]) {
      c.fillStyle = '#d4b48a';
      c.beginPath(); c.ellipse(16, -6, 18, 10, -0.3, 0, 7); c.fill();
    } else {
      c.fillStyle = '#ffd166'; c.fillRect(-16, -6, 94, 10);
    }
    // Smokestack & cowcatcher
    c.fillStyle = '#333'; c.beginPath(); c.roundRect(44, -66, 22, 40, 4); c.fill(); c.stroke();
    c.fillStyle = '#f2b838'; c.beginPath(); c.moveTo(80, 14); c.lineTo(102, 46); c.lineTo(78, 46); c.closePath(); c.fill(); c.stroke();
    // Chassis
    c.fillStyle = '#402617'; c.fillRect(-86, 36, 168, 16);
    // Wheels
    const wheelXs = [-56, -12, 56];
    wheelXs.forEach((wx, idx) => {
      const wobble = idx === 2 && !done[0] ? 0.32 : 0;
      c.save(); c.translate(wx, 56); c.rotate(spin + wobble);
      c.fillStyle = '#e65540'; c.strokeStyle = '#2d1c12'; c.lineWidth = 3;
      c.beginPath(); c.arc(0, 0, idx === 0 ? 24 : 20, 0, 7); c.fill(); c.stroke();
      c.fillStyle = '#ffd166'; c.beginPath(); c.arc(0, 0, 7, 0, 7); c.fill();
      c.restore();
    });
    if (!done[1]) drawSqueakLines(c, -20, 56);
  } else if (id === 'duck') {
    const col = done[2] ? '#ffd238' : '#d6b44d';
    c.fillStyle = col; c.strokeStyle = '#6e4c0e'; c.lineWidth = 3;
    // Body
    c.beginPath(); c.ellipse(-8, 26, 70, 46, 0, 0, 7); c.fill(); c.stroke();
    // Tail
    c.beginPath(); c.moveTo(-66, 8); c.lineTo(-92, -16); c.lineTo(-56, 30); c.closePath(); c.fill(); c.stroke();
    // Wing
    c.fillStyle = done[2] ? '#f5b82e' : '#c4a241';
    c.beginPath(); c.ellipse(-12, 28, 38, 20, -0.15, 0, 7); c.fill(); c.stroke();
    // Head
    c.fillStyle = col;
    c.beginPath(); c.arc(34, -34, 34, 0, 7); c.fill(); c.stroke();
    // Eye
    c.fillStyle = '#24140a'; c.beginPath(); c.arc(44, -40, 5.5, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(46, -42, 2, 0, 7); c.fill();
    // Beak
    c.fillStyle = done[1] ? '#ff7b29' : '#b8764b';
    c.beginPath(); c.ellipse(72, -28, 20, 10, 0.1, 0, 7); c.fill(); c.stroke();
    if (!done[0]) drawCrack(c, -18, 52);
    if (!done[2]) drawDust(c, -16, 4);
  } else if (id === 'marionette') {
    const dance = anim > 0 ? Math.sin(anim * Math.PI * 8) * 18 : 0;
    // Wooden crossbar
    c.strokeStyle = '#6e4522'; c.lineWidth = 8; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-58, -94); c.lineTo(58, -94); c.stroke();
    // Strings
    c.strokeStyle = '#fff8ecaa'; c.lineWidth = 1.8;
    c.beginPath(); c.moveTo(-40, -94); c.lineTo(-42, -12 + dance * 0.4); c.stroke();
    c.beginPath(); c.moveTo(0, -94); c.lineTo(0, -68); c.stroke();
    if (done[0]) {
      c.beginPath(); c.moveTo(40, -94); c.lineTo(44, -14 - dance * 0.4); c.stroke();
    } else {
      c.strokeStyle = '#ff9a9a';
      c.beginPath(); c.moveTo(40, -94); c.lineTo(48, -62); c.stroke();
    }
    // Head
    c.fillStyle = '#fce0c0'; c.strokeStyle = '#5c3314'; c.lineWidth = 2.6;
    c.beginPath(); c.arc(0, -48, 22, 0, 7); c.fill(); c.stroke();
    // Hat
    c.fillStyle = '#e05353';
    c.beginPath(); c.moveTo(-22, -62); c.lineTo(0, -88); c.lineTo(22, -62); c.closePath(); c.fill(); c.stroke();
    // Face
    c.fillStyle = '#2d1a0d';
    c.beginPath(); c.arc(-7, -50, 2.8, 0, 7); c.arc(7, -50, 2.8, 0, 7); c.fill();
    if (done[2]) {
      c.fillStyle = '#ff8aa3'; c.beginPath(); c.arc(-13, -44, 4, 0, 7); c.arc(13, -44, 4, 0, 7); c.fill();
      c.strokeStyle = '#b52f46'; c.lineWidth = 2.2; c.beginPath(); c.arc(0, -44, 7, 0.2, Math.PI - 0.2); c.stroke();
    } else {
      c.fillStyle = '#c4a482'; c.fillRect(-10, -45, 20, 6);
    }
    // Tunic body
    c.fillStyle = '#4f7ec9';
    c.beginPath(); c.roundRect(-24, -24, 48, 52, 10); c.fill(); c.stroke();
    // Arms
    c.strokeStyle = '#4f7ec9'; c.lineWidth = 12;
    c.beginPath(); c.moveTo(-24, -14); c.lineTo(-46, -12 + dance * 0.4); c.stroke();
    c.beginPath(); c.moveTo(24, -14); c.lineTo(done[0] ? 46 : 38, done[0] ? -14 - dance * 0.4 : 20); c.stroke();
    // Legs
    c.strokeStyle = '#e05353'; c.lineWidth = 12;
    c.beginPath(); c.moveTo(-12, 28); c.lineTo(done[1] ? -18 : -32, 72 + dance * 0.3); c.stroke();
    c.beginPath(); c.moveTo(12, 28); c.lineTo(18, 72 - dance * 0.3); c.stroke();
  } else if (id === 'robot') {
    // Antenna
    c.save();
    if (!done[2]) c.rotate(0.28);
    c.strokeStyle = '#5c6b7a'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(0, -78); c.lineTo(0, -104); c.stroke();
    c.fillStyle = anim > 0 ? '#ffe066' : '#e05353';
    c.beginPath(); c.arc(0, -106, 8, 0, 7); c.fill();
    c.restore();
    // Head
    c.fillStyle = '#8cc2de'; c.strokeStyle = '#2d4759'; c.lineWidth = 3;
    c.beginPath(); c.roundRect(-36, -78, 72, 46, 12); c.fill(); c.stroke();
    // Eyes
    c.fillStyle = anim > 0 ? '#7df7c2' : '#fff5b8';
    c.beginPath(); c.arc(-14, -56, 8, 0, 7); c.arc(14, -56, 8, 0, 7); c.fill();
    c.fillStyle = '#1f2d38'; c.beginPath(); c.arc(-14, -56, 3.5, 0, 7); c.arc(14, -56, 3.5, 0, 7); c.fill();
    // Arms
    c.fillStyle = '#73a8c4';
    const armLift = anim > 0 ? -0.6 : (!done[1] ? 0.15 : 0);
    c.save(); c.translate(-52, -10); c.rotate(armLift);
    c.beginPath(); c.roundRect(-14, 0, 22, 54, 9); c.fill(); c.stroke();
    c.restore();
    c.beginPath(); c.roundRect(46, -10, 22, 54, 9); c.fill(); c.stroke();
    if (!done[1]) drawSqueakLines(c, -60, -8);
    // Chest body
    c.fillStyle = '#9cd0eb';
    c.beginPath(); c.roundRect(-46, -26, 92, 78, 12); c.fill(); c.stroke();
    c.fillStyle = '#fff9f0'; c.beginPath(); c.roundRect(-28, -10, 56, 40, 8); c.fill(); c.stroke();
    if (done[0]) {
      c.fillStyle = anim > 0 ? '#ff6b8b' : '#4ec992';
      c.beginPath(); c.arc(0, 10, 12, 0, 7); c.fill();
    } else {
      drawCrack(c, 0, 10);
    }
    // Legs
    c.fillStyle = '#5c8aa6';
    c.beginPath(); c.roundRect(-34, 52, 24, 34, 6); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(10, 52, 24, 34, 6); c.fill(); c.stroke();
  } else if (id === 'jackbox') {
    const pop = anim > 0 ? Math.min(1, anim * 2.5) : 0;
    // Box
    c.fillStyle = done[2] ? '#e05375' : '#a86978'; c.strokeStyle = '#4a1b28'; c.lineWidth = 3;
    c.beginPath(); c.roundRect(-56, -16, 112, 98, 10); c.fill(); c.stroke();
    if (done[2]) {
      c.fillStyle = '#ffd166'; c.fillRect(-38, -14, 16, 94);
      c.fillStyle = '#57c4e5'; c.fillRect(22, -14, 16, 94);
    }
    // Star badge
    c.fillStyle = '#fff5d6'; c.beginPath(); c.arc(0, 32, 18, 0, 7); c.fill();
    // Crank
    c.strokeStyle = '#c99332'; c.lineWidth = 6;
    c.beginPath(); c.moveTo(56, 22); c.lineTo(82, 22); c.lineTo(82, 2); c.stroke();
    c.fillStyle = '#e05353'; c.beginPath(); c.arc(82, 2, 8, 0, 7); c.fill();
    if (!done[0]) drawSqueakLines(c, 74, 22);
    // Lid
    c.save(); c.translate(-56, -18); c.rotate(pop > 0 ? -1.4 * pop : (!done[1] ? -0.18 : 0));
    c.fillStyle = '#ffd166'; c.beginPath(); c.roundRect(0, -14, 112, 16, 6); c.fill(); c.stroke();
    c.restore();
    // Popping jester during test!
    if (pop > 0) {
      c.strokeStyle = '#666'; c.lineWidth = 4;
      c.beginPath();
      for (let i = 0; i < 6; i++) c.lineTo((i % 2 ? -12 : 12), -18 - i * 10 * pop);
      c.stroke();
      c.fillStyle = '#ffe2c2'; c.beginPath(); c.arc(0, -18 - 66 * pop, 22, 0, 7); c.fill(); c.stroke();
      c.fillStyle = '#46b882'; c.beginPath(); c.moveTo(-22, -32 - 66 * pop); c.lineTo(0, -56 - 66 * pop); c.lineTo(22, -32 - 66 * pop); c.closePath(); c.fill();
      c.fillStyle = '#222'; c.beginPath(); c.arc(-7, -20 - 66 * pop, 3, 0, 7); c.arc(7, -20 - 66 * pop, 3, 0, 7); c.fill();
    }
  } else if (id === 'xylophone') {
    // Wooden rails
    c.fillStyle = '#b5743c'; c.strokeStyle = '#4d2b10'; c.lineWidth = 3;
    c.beginPath(); c.roundRect(-88, -32, 176, 16, 6); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(-88, 36, 176, 16, 6); c.fill(); c.stroke();
    if (!done[0]) drawCrack(c, -64, 44);
    const cols = ['#e65353', '#f29938', '#f5d43d', '#57bd6a', '#4da3e0', '#8f63d9'];
    for (let i = 0; i < 6; i++) {
      const bx = -72 + i * 28;
      const bh = 112 - i * 8;
      const lift = anim > 0 ? Math.max(0, Math.sin(anim * Math.PI * 6 - i)) * 8 : 0;
      c.fillStyle = done[2] ? cols[i] : '#9c8a7a';
      c.beginPath(); c.roundRect(bx - 10, -bh / 2 - lift, 20, bh, 6); c.fill(); c.stroke();
      // Brass pegs
      c.fillStyle = '#ffd166';
      c.beginPath(); c.arc(bx, -bh / 2 + 12 - lift, 4, 0, 7); c.fill();
      if (!(i === 4 && !done[1])) {
        c.beginPath(); c.arc(bx, bh / 2 - 12 - lift, 4, 0, 7); c.fill();
      }
    }
  } else if (id === 'rocket') {
    // Fins
    c.fillStyle = '#d94c4c'; c.strokeStyle = '#4f1818'; c.lineWidth = 3;
    c.save(); if (!done[1]) c.translate(-8, 12);
    c.beginPath(); c.moveTo(-36, 20); c.lineTo(-70, 68); c.lineTo(-28, 56); c.closePath(); c.fill(); c.stroke();
    c.restore();
    c.beginPath(); c.moveTo(36, 20); c.lineTo(70, 68); c.lineTo(28, 56); c.closePath(); c.fill(); c.stroke();
    // Body
    c.fillStyle = done[2] ? '#e8eef5' : '#aeb8c2';
    c.beginPath(); c.moveTo(0, -96); c.quadraticCurveTo(46, -34, 36, 58); c.lineTo(-36, 58); c.quadraticCurveTo(-46, -34, 0, -96); c.fill(); c.stroke();
    // Nose stripe
    c.fillStyle = '#d94c4c';
    c.beginPath(); c.moveTo(0, -96); c.quadraticCurveTo(22, -68, 25, -52); c.lineTo(-25, -52); c.quadraticCurveTo(-22, -68, 0, -96); c.fill();
    // Porthole
    c.fillStyle = '#6bcbf0'; c.strokeStyle = '#c99332'; c.lineWidth = 5;
    c.beginPath(); c.arc(0, -10, 20, 0, 7); c.fill(); c.stroke();
    // Wind-up key
    c.strokeStyle = '#c99332'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(38, 12); c.lineTo(62, 12); c.stroke();
    c.beginPath(); c.arc(68, 4, 8, 0, 7); c.arc(68, 20, 8, 0, 7); c.stroke();
    if (!done[0]) drawSqueakLines(c, 58, 12);
    if (anim > 0) {
      c.fillStyle = '#ff9f38';
      c.beginPath(); c.moveTo(-20, 60); c.lineTo(0, 96 + Math.sin(t * 24) * 10); c.lineTo(20, 60); c.closePath(); c.fill();
    }
  } else if (id === 'horse') {
    const wood = done[2] ? '#d49557' : '#a87b52';
    // Rocker
    c.strokeStyle = '#7d441b'; c.lineWidth = 12; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-88, 62); c.quadraticCurveTo(0, 94, 88, 62); c.stroke();
    if (!done[0]) drawCrack(c, 42, 74);
    // Legs
    c.strokeStyle = wood; c.lineWidth = 14;
    c.beginPath(); c.moveTo(-36, 18); c.lineTo(-56, 66); c.moveTo(36, 18); c.lineTo(56, 66); c.stroke();
    // Body
    c.fillStyle = wood; c.strokeStyle = '#5c3314'; c.lineWidth = 3;
    c.beginPath(); c.ellipse(0, 4, 54, 28, 0, 0, 7); c.fill(); c.stroke();
    // Neck & head
    c.beginPath(); c.moveTo(-32, -8); c.lineTo(-64, -64); c.lineTo(-86, -42); c.lineTo(-52, -2); c.closePath(); c.fill(); c.stroke();
    // Saddle
    c.fillStyle = done[1] ? '#d94848' : '#9c6e6e';
    c.beginPath(); c.ellipse(0, -14, 24, 14, 0, 0, 7); c.fill(); c.stroke();
    // Tail & eye
    c.strokeStyle = '#f5dfb8'; c.lineWidth = 8;
    c.beginPath(); c.moveTo(50, -2); c.quadraticCurveTo(78, 8, 70, 32); c.stroke();
    c.fillStyle = '#24140a'; c.beginPath(); c.arc(-62, -46, 3.5, 0, 7); c.fill();
  } else if (id === 'bunny') {
    const col = done[2] ? '#f2a7c0' : '#c993a5';
    c.fillStyle = col; c.strokeStyle = '#6e344b'; c.lineWidth = 3;
    // Ears
    c.beginPath(); c.ellipse(22, -74, 12, 34, 0.2, 0, 7); c.fill(); c.stroke();
    c.save(); c.translate(-22, -62); c.rotate(done[0] ? -0.25 : -0.85);
    c.beginPath(); c.ellipse(0, -16, 12, 32, 0, 0, 7); c.fill(); c.stroke();
    if (done[0]) {
      c.strokeStyle = '#e05375'; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(-6, 4); c.lineTo(6, 4); c.moveTo(-6, 10); c.lineTo(6, 10); c.stroke();
    }
    c.restore();
    // Body & patchwork
    c.fillStyle = col; c.beginPath(); c.ellipse(0, 34, 44, 48, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#ffe599'; c.beginPath(); c.roundRect(-22, 22, 22, 22, 4); c.fill(); c.stroke();
    c.fillStyle = '#9be3c2'; c.beginPath(); c.roundRect(4, 38, 18, 18, 4); c.fill(); c.stroke();
    // Head
    c.fillStyle = col; c.beginPath(); c.arc(0, -24, 34, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#2b1820'; c.beginPath(); c.arc(-11, -28, 4, 0, 7); c.arc(11, -28, 4, 0, 7); c.fill();
    c.fillStyle = '#ff6b93'; c.beginPath(); c.arc(0, -18, 4.5, 0, 7); c.fill();
    // Bow
    if (done[1]) {
      c.fillStyle = '#4da3e0';
      c.beginPath(); c.moveTo(0, 12); c.lineTo(-18, 2); c.lineTo(-18, 22); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(0, 12); c.lineTo(18, 2); c.lineTo(18, 22); c.closePath(); c.fill(); c.stroke();
    } else {
      c.strokeStyle = '#8a5064'; c.setLineDash([4, 3]); c.beginPath(); c.arc(0, 12, 12, 0, 7); c.stroke(); c.setLineDash([]);
    }
  } else if (id === 'top') {
    const spin = anim > 0 ? Math.sin(anim * Math.PI * 16) * 0.12 : 0;
    c.rotate(spin);
    // Handle
    c.fillStyle = '#c99332'; c.strokeStyle = '#4d2b10'; c.lineWidth = 3;
    c.beginPath(); c.roundRect(-8, -88, 16, 42, 6); c.fill(); c.stroke();
    // Cone body
    c.fillStyle = done[1] ? '#45a3d9' : '#7b8fa1';
    c.beginPath(); c.moveTo(-72, -16); c.quadraticCurveTo(0, -56, 72, -16); c.lineTo(0, 76); c.closePath(); c.fill(); c.stroke();
    // Stripe
    if (done[1]) {
      c.fillStyle = '#ffd166';
      c.beginPath(); c.moveTo(-58, 0); c.lineTo(58, 0); c.lineTo(44, 18); c.lineTo(-44, 18); c.closePath(); c.fill();
    }
    // Rim & spindle
    c.fillStyle = done[2] ? '#ffd866' : '#a89359';
    c.beginPath(); c.ellipse(0, -16, 74, 16, 0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#c99332'; c.beginPath(); c.arc(0, 76, 8, 0, 7); c.fill(); c.stroke();
    if (!done[0]) drawSqueakLines(c, 0, 74);
  } else if (id === 'musicbox') {
    const openLid = anim > 0 ? 1 : 0.4;
    // Box base
    c.fillStyle = done[2] ? '#8e44ad' : '#6f557a'; c.strokeStyle = '#361845'; c.lineWidth = 3;
    c.beginPath(); c.roundRect(-64, -4, 128, 80, 10); c.fill(); c.stroke();
    // Lid
    c.save(); c.translate(-64, -4); c.rotate(-openLid * 0.9);
    c.fillStyle = done[2] ? '#a65cc9' : '#7c628a';
    c.beginPath(); c.roundRect(0, -16, 128, 18, 6); c.fill(); c.stroke();
    c.restore();
    // Brass star dancer
    c.save(); c.translate(0, -24 - (anim > 0 ? 14 : 0)); c.rotate(anim * 10);
    c.fillStyle = '#ffd166'; c.strokeStyle = '#8c5e11'; c.lineWidth = 2;
    drawStar(c, 0, 0, 20, 9); c.fill(); c.stroke();
    c.restore();
    // Gear window
    c.fillStyle = '#ffe8a8'; c.beginPath(); c.arc(10, 34, 18, 0, 7); c.fill(); c.stroke();
    if (!done[0]) drawSqueakLines(c, 10, 34);
    if (!done[1]) drawCrack(c, -58, -6);
  } else if (id === 'soldier') {
    // Hat
    c.fillStyle = '#262b38'; c.strokeStyle = '#111'; c.lineWidth = 3;
    c.beginPath(); c.roundRect(-24, -96, 48, 42, 8); c.fill(); c.stroke();
    c.fillStyle = '#ffd166'; c.fillRect(-26, -62, 52, 8);
    // Head
    c.fillStyle = '#fce0c0'; c.beginPath(); c.arc(0, -34, 24, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#222'; c.beginPath(); c.arc(-8, -38, 3, 0, 7); c.arc(8, -38, 3, 0, 7); c.fill();
    // Mustache
    c.fillStyle = '#fff'; c.beginPath(); c.ellipse(-9, -26, 9, 4, -0.2, 0, 7); c.ellipse(9, -26, 9, 4, 0.2, 0, 7); c.fill();
    // Tunic
    c.fillStyle = done[1] ? '#d63a3a' : '#9c5a5a';
    c.beginPath(); c.roundRect(-34, -8, 68, 68, 10); c.fill(); c.stroke();
    // Belt buckle
    c.fillStyle = '#222'; c.fillRect(-34, 42, 68, 12);
    c.fillStyle = done[2] ? '#ffd866' : '#8f8256';
    c.fillRect(-12, 40, 24, 16);
    // Arms
    c.fillStyle = done[1] ? '#d63a3a' : '#9c5a5a';
    c.beginPath(); c.roundRect(-52, -4, 18, 48, 8); c.fill(); c.stroke();
    c.save(); c.translate(36, 4); c.rotate(anim > 0 ? -1.1 : (!done[0] ? 0.55 : 0));
    c.beginPath(); c.roundRect(0, -6, 18, 48, 8); c.fill(); c.stroke();
    c.restore();
    // Boots
    c.fillStyle = '#262b38';
    c.fillRect(-26, 60, 20, 26); c.fillRect(6, 60, 20, 26);
  } else if (id === 'drum') {
    // Cylinder body
    c.fillStyle = done[2] ? '#e08b36' : '#a87d52'; c.strokeStyle = '#4d2b10'; c.lineWidth = 3;
    c.beginPath(); c.roundRect(-68, -28, 136, 94, 14); c.fill(); c.stroke();
    // Zigzag stripe
    if (done[2]) {
      c.strokeStyle = '#d93838'; c.lineWidth = 6;
      c.beginPath(); c.moveTo(-64, 30); c.lineTo(-32, 0); c.lineTo(0, 30); c.lineTo(32, 0); c.lineTo(64, 30); c.stroke();
    }
    // Tension cords
    c.strokeStyle = done[1] ? '#fff3d1' : '#b89f78'; c.lineWidth = 3;
    for (let x = -48; x <= 48; x += 24) {
      if (x === 48 && !done[1]) continue;
      c.beginPath(); c.moveTo(x, -20); c.lineTo(x, 58); c.stroke();
    }
    // Top drum head
    c.fillStyle = '#fff8e8'; c.beginPath(); c.ellipse(0, -28, 70, 22, 0, 0, 7); c.fill(); c.stroke();
    if (!done[0]) drawCrack(c, -46, -26);
    // Drumsticks tapping during test
    const beat = anim > 0 ? Math.sin(anim * Math.PI * 10) * 0.25 : 0;
    c.strokeStyle = '#8c5322'; c.lineWidth = 6;
    c.beginPath(); c.moveTo(-60, -70 + beat * 40); c.lineTo(-10, -32); c.stroke();
    c.beginPath(); c.moveTo(60, -70 - beat * 40); c.lineTo(10, -32); c.stroke();
  } else if (id === 'kaleido') {
    c.save(); c.rotate(-0.22 + (anim > 0 ? Math.sin(anim * Math.PI * 6) * 0.1 : 0));
    c.fillStyle = done[2] ? '#469c8f' : '#63807b'; c.strokeStyle = '#1e423d'; c.lineWidth = 3;
    c.beginPath(); c.roundRect(-80, -28, 160, 56, 12); c.fill(); c.stroke();
    // Brass collars
    c.fillStyle = done[2] ? '#ffd166' : '#9c8b5c';
    c.fillRect(-68, -30, 18, 60); c.fillRect(48, -30, 20, 60);
    if (!done[0]) drawCrack(c, -58, -10);
    // Jewel wheel
    c.save(); c.translate(72, 0); c.rotate(anim * 8);
    for (let i = 0; i < 6; i++) {
      c.fillStyle = ['#ff6b8b', '#ffd166', '#6bcbf0', '#8ef0a8', '#b785ff', '#ff9f43'][i];
      c.beginPath(); c.arc(Math.cos(i) * 12, Math.sin(i) * 12, 8, 0, 7); c.fill();
    }
    c.restore();
    if (!done[1]) drawSqueakLines(c, 68, 6);
    c.restore();
  } else if (id === 'sailboat') {
    // Mast
    c.fillStyle = '#7d4a21'; c.fillRect(-4, -88, 8, 124);
    // Main sail
    c.fillStyle = '#fffaf0'; c.strokeStyle = '#5c4b37'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(4, -84); c.quadraticCurveTo(64, -36, 54, 24); c.lineTo(4, 24); c.closePath(); c.fill(); c.stroke();
    if (!done[0]) {
      c.strokeStyle = '#8c6d53'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(16, -42); c.lineTo(36, -32); c.lineTo(20, -22); c.stroke();
    } else {
      c.strokeStyle = '#e05353'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(22, -40); c.lineTo(28, -28); c.stroke();
    }
    // Jib sail
    c.fillStyle = '#ffe599';
    c.beginPath(); c.moveTo(-4, -70); c.lineTo(-54, 20); c.lineTo(-4, 20); c.closePath(); c.fill(); c.stroke();
    // Hull
    c.fillStyle = '#c47b3f'; c.strokeStyle = '#4d2b10'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-78, 28); c.lineTo(78, 28); c.lineTo(54, 68); c.lineTo(-54, 68); c.closePath(); c.fill(); c.stroke();
    if (done[2]) {
      c.fillStyle = '#3d7ec2'; c.fillRect(-62, 42, 124, 10);
    }
    if (!done[1]) drawCrack(c, -26, 48);
  }

  // Sparkle aura when all fixed!
  if (fixedAll) {
    for (let i = 0; i < 4; i++) {
      const a = t * 1.4 + i * 1.57;
      const sx = Math.cos(a) * 86;
      const sy = Math.sin(a) * 58 - 10;
      c.fillStyle = '#ffe680';
      drawStar(c, sx, sy, 8 + Math.sin(t * 4 + i) * 2, 3.5);
      c.fill();
    }
  }

  c.restore();
}

function drawCrack(c, x, y) {
  c.save();
  c.strokeStyle = '#2d1408'; c.lineWidth = 3; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - 10, y - 10); c.lineTo(x - 2, y - 1); c.lineTo(x - 6, y + 5); c.lineTo(x + 8, y + 12);
  c.stroke();
  c.restore();
}

function drawSqueakLines(c, x, y) {
  c.save();
  c.strokeStyle = '#ff6b57'; c.lineWidth = 2.5;
  for (let i = 0; i < 3; i++) {
    const a = -0.7 + i * 0.7;
    c.beginPath();
    c.moveTo(x + Math.cos(a) * 14, y + Math.sin(a) * 14);
    c.lineTo(x + Math.cos(a) * 24, y + Math.sin(a) * 24);
    c.stroke();
  }
  c.restore();
}

function drawDust(c, x, y) {
  c.save();
  c.fillStyle = 'rgba(130, 108, 88, 0.55)';
  for (const [dx, dy, r] of [[-8, -4, 9], [6, 5, 11], [-2, 10, 7]]) {
    c.beginPath(); c.arc(x + dx, y + dy, r, 0, 7); c.fill();
  }
  c.restore();
}

function drawStar(c, x, y, r1, r2) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5 - Math.PI / 2;
    const r = i % 2 === 0 ? r1 : r2;
    c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
  }
  c.closePath();
}
