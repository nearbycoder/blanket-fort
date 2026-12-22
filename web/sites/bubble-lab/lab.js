// The true bits: how thick a soap skin is, what colour that makes it, what is in the mix, and the list of things to try.

// Light bounces off the front and the back of a soap skin, and the two bounces add up or cancel out.
// So the colour tells you how thick the skin is. This works it out properly, for 0 to 1300 millionths of a millimetre.
export const THICK = 1300, FILM = new Uint8Array(521 * 3);
const BANDS = [[600, 620, 640, 660], [515, 530, 545, 560], [440, 452, 464, 476]];
for (let i = 0; i <= 520; i++) BANDS.forEach((b, k) => { const d = i / 520 * THICK, s = b.reduce((a, l) => a + Math.sin(2 * Math.PI * 1.33 * d / l) ** 2, 0) / b.length; FILM[i * 3 + k] = Math.round(255 * Math.min(1, s * 1.08)); });
export const film = (nm) => { const i = Math.max(0, Math.min(520, Math.round(nm / THICK * 520))) * 3; return [FILM[i], FILM[i + 1], FILM[i + 2]]; };

// What goes in the bowl. Up to three squirts of each.
export const STUFF = {
  soap: ['Soap', '#ffd23a'], sugar: ['Sugar', '#ffffff'], glycerine: ['Glycerine', '#a5f0c8'], gum: ['Guar gum', '#e8c79a'], salt: ['Salt', '#c9d6ff'],
};
// life: how slowly the skin drains and dries. big: how far it stretches. bounce: how well it bounces off a glove.
export function mixIs(m) {
  const { soap = 0, sugar = 0, glycerine = 0, gum = 0, salt = 0 } = m;
  const r = (id, name, about, life, big, bounce = 1) => ({ id, name, about, life, big, bounce });
  if (!soap) return r('wet', 'Wet Water', 'No soap, no bubbles. Plain water pulls itself together too hard to stretch into a skin.', .02, .25, 0);
  if (salt) return r('sea', 'Grumpy Sea', 'Salt spoils it. The skins come out weak and go pop early.', .3, .6, 0);
  if (gum > 2) return r('gloop', 'Gloop', 'So much gum that it hardly stretches. Lovely noise, though.', 1.2, .45, 2);
  if (gum && sugar && glycerine) return r('soup', 'Everything Soup', 'A bit of the lot. Big, slow, shiny and rather proud of itself.', 3.2, 1.7, 5);
  if (gum && glycerine) return r('giant', 'The Whopper', 'Gum helps the skin stretch. Glycerine keeps it wet. Together they make giants.', 2.6, 2, 3);
  if (gum) return r('stretch', 'Stretchy Pants', 'Gum is made of very long tangly bits, so the skin can stretch and stretch.', 1.5, 1.7, 2);
  if (glycerine && sugar) return r('bouncy', 'Bouncy Castle', 'A thick, tough, syrupy skin. Try it with the woolly glove.', 3, 1.15, 9);
  if (glycerine) return r('long', 'Long Laster', 'Glycerine holds on to water, so the skin is slow to dry out.', 2.8, 1.1, 3);
  if (sugar) return r('sweet', 'Sweet and Shiny', 'Sugar makes the water thicker, so it drains more slowly.', 1.9, 1.1, 3);
  if (soap > 2) return r('foam', 'Foam Party', 'Nothing but soap. Loads of froth, all of it small and short.', .6, .55, 1);
  return r('sink', 'Kitchen Sink Mix', 'Soap and water. The soap sits on both sides of the water like bread on a sandwich.', 1, 1, 2);
}
export const MIXES = ['sink', 'sweet', 'long', 'stretch', 'giant', 'bouncy', 'foam', 'sea', 'gloop', 'soup', 'wet'];

export const TRY = [
  ['one', 'Blow a bubble', 'Press and hold, then let go. A bubble is a very thin skin of soapy water with air inside.'],
  ['star', 'Blow one with the star wand', 'It comes out round! The skin pulls itself as small as it can, and round is the smallest way to wrap up air.'],
  ['two', 'Stick two bubbles together', 'They share one wall, because one wall is less skin than two.'],
  ['many', 'Make a clump of six', 'Three walls always meet at the same angle. Bees use that shape too.'],
  ['in', 'Put a bubble inside a bubble', 'Use the straw. A wet straw slides through the skin and the skin closes round it.'],
  ['inin', 'A bubble in a bubble in a bubble', 'Three skins, one inside the other. Fancy.'],
  ['cube', 'Blow a square bubble', 'Use the wire cube. The skins pull on the middle bubble from every side, so it cannot be round.'],
  ['mix', 'Mix a new recipe', 'Press Mix. Soap is not the only thing you can put in.'],
  ['long', 'Keep a bubble for 25 seconds', 'Bubbles pop when the skin drains thin or dries out. A better mix slows both.'],
  ['black', 'See a bubble go clear at the top', 'When the skin gets thin enough, the colours vanish. That bit is thinner than a thousandth of a hair.'],
  ['big', 'Blow a whopper', 'Try the big loop and a stretchy mix.'],
  ['twenty', 'Have twenty five bubbles at once', 'Wave a wand about, or use the straw.'],
  ['bounce', 'Bounce one five times on the glove', 'Wool only touches the skin with tiny hairs. A bare finger is dry, so it goes pop.'],
  ['swoop', 'Pop eight in one swoop', 'Hold your finger down and slide.'],
  ['ice', 'Freeze a bubble', 'Press Winter. On a properly cold day this really works. Ice feathers grow across the skin.'],
  ['tinkle', 'Tap a frozen bubble', 'It does not pop. It breaks, like the thinnest glass in the world.'],
  ['away', 'Let the wind take one', 'Press Wind and wave it goodbye.'],
  ['dog', 'Let Biscuit pop one', 'Biscuit has never once caught a bubble and kept it.'],
  ['book', 'Find all eleven mixes', 'You are now a Professor of Froth.'],
];
