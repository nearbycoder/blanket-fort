// Campfire Cookout — 24 woodland campers, custom orders, campfire stories, ingredients & portraits.

export const SKEWER_ITEMS = [
  { id: 'corn', name: 'Sweet Corn', color: '#ffd447' },
  { id: 'pepper', name: 'Red Pepper', color: '#ff5c4d' },
  { id: 'mushroom', name: 'Mushroom', color: '#d4b494' },
  { id: 'pineapple', name: 'Pineapple', color: '#ffe169' },
  { id: 'tomato', name: 'Tomato', color: '#ff4242' },
  { id: 'apple', name: 'Crisp Apple', color: '#8de063' },
];

export const SOUP_ITEMS = [
  { id: 'carrot', name: 'Carrot', color: '#ff8c38' },
  { id: 'potato', name: 'Potato', color: '#e6c88e' },
  { id: 'mushroom', name: 'Forest Shroom', color: '#bfa082' },
  { id: 'herb', name: 'Wild Herb', color: '#52bd6e' },
  { id: 'pea', name: 'Sweet Pea', color: '#7ee05a' },
  { id: 'pumpkin', name: 'Pumpkin', color: '#f2782e' },
];

export const DISH_LABELS = {
  mallow: 'Golden Marshmallow',
  smore: 'Toasty S\'more',
  skewer: 'Grilled Skewer',
  soup: 'Bubbly Camp Soup',
};

// 24 unique woodland campers across 8 species (3 each: bear, hedgehog, owl, fox, frog, raccoon, badger, squirrel)
export const CAMPERS = [
  { id: 'barnaby', name: 'Barnaby Bear', species: 'bear', fur: '#8f5b3a', accent: '#f0cfa8', scarf: '#e85d4a',
    order: ['mallow'], story: 'Once I tried to count all the pinecones in Pine Hollow, fell asleep at forty-two, and woke up wearing a squirrel as a hat.' },
  { id: 'bramble-hog', name: 'Prickles Hedgehog', species: 'hedgehog', fur: '#7d6352', accent: '#f2dec8', scarf: '#58b878',
    order: ['mallow', 'skewer'], story: 'I carry tiny lanterns on my quills whenever fireflies take a night off, so the beetles can find their picnic.' },
  { id: 'prof-hoot', name: 'Professor Hoot', species: 'owl', fur: '#786258', accent: '#f0e2d0', scarf: '#4f7de8',
    order: ['soup'], story: 'Did you know every constellation in this sky looks like a teapot if you tilt your head sideways and squint?' },
  { id: 'pip-fox', name: 'Pip Fox', species: 'fox', fur: '#e06b2f', accent: '#fff4e4', scarf: '#ffd242',
    order: ['smore'], story: 'I raced my own shadow around the oak tree three times before realising it only moves when I do!' },
  { id: 'croakie', name: 'Croakie Frog', species: 'frog', fur: '#55b557', accent: '#d8f5a2', scarf: '#ff7fb8',
    order: ['skewer'], story: 'Our lily-pad choir practised a brand-new ribbit harmony tonight — even the tadpoles clapped their tails.' },
  { id: 'bandit', name: 'Bandit Raccoon', species: 'raccoon', fur: '#7c8294', accent: '#e4e7f0', scarf: '#ff6b57',
    order: ['smore', 'soup'], story: 'I washed a marshmallow in the creek once because I wash everything! It disappeared, so now I eat them dry.' },
  { id: 'betty', name: 'Betty Badger', species: 'badger', fur: '#4d505e', accent: '#f5f5f5', scarf: '#a67aff',
    order: ['soup', 'mallow'], story: 'My burrow has seventeen secret snack cupboards, and every single one smells like warm cinnamon toast.' },
  { id: 'nutmeg', name: 'Nutmeg Squirrel', species: 'squirrel', fur: '#c46f3b', accent: '#fae0be', scarf: '#4fd19b',
    order: ['mallow', 'skewer'], story: 'I hid an acorn so cleverly last autumn that a baby oak tree sprouted right beside my front doormat!' },

  { id: 'clover-bear', name: 'Clover Bear', species: 'bear', fur: '#a8744f', accent: '#fae3c6', scarf: '#ffd242',
    order: ['smore', 'skewer'], story: 'Whenever bees hum near my hammock, I hum back in a deep bear voice and we sound like a giant tuba.' },
  { id: 'tumble', name: 'Tumble Hedgehog', species: 'hedgehog', fur: '#91745f', accent: '#f7e7d4', scarf: '#ff7fb8',
    order: ['soup'], story: 'I rolled down Mossy Hill so fast that three fallen leaves stuck to me and everyone thought I was a rolling salad.' },
  { id: 'luna-owl', name: 'Luna Owl', species: 'owl', fur: '#a39bb0', accent: '#f4f0fa', scarf: '#ffd242',
    order: ['mallow', 'soup'], story: 'From the top pine branch I can see the Blanket Fort glowing like a cosy orange firefly in the dark.' },
  { id: 'rusty', name: 'Rusty Fox', species: 'fox', fur: '#c9532b', accent: '#fff0dc', scarf: '#4fd19b',
    order: ['skewer', 'soup'], story: 'I built a snow-fox last winter and put my scarf on it — by morning a robin had nested in its ear!' },
  { id: 'pebble', name: 'Pebble Frog', species: 'frog', fur: '#3e997a', accent: '#c9f2dc', scarf: '#ff9642',
    order: ['mallow', 'smore'], story: 'My biggest jump ever crossed four puddles and landed right on a mushroom soft as a feather pillow.' },
  { id: 'pockets', name: 'Pockets Raccoon', species: 'raccoon', fur: '#686f82', accent: '#dfe3ed', scarf: '#5cbfff',
    order: ['skewer'], story: 'In my left pocket I keep shiny pebbles; in my right pocket I keep extra napkins for sticky s\'mores.' },
  { id: 'bruno', name: 'Bruno Badger', species: 'badger', fur: '#3f4352', accent: '#ffffff', scarf: '#ff6b57',
    order: ['soup', 'skewer'], story: 'Grandpa Badger taught me that stirring camp soup counterclockwise twice makes the carrots extra cheerful.' },
  { id: 'acorn-sq', name: 'Zippy Squirrel', species: 'squirrel', fur: '#d98548', accent: '#ffebd0', scarf: '#a67aff',
    order: ['smore'], story: 'I rode a treehouse zip-line all the way here just because I smelled toasted marshmallows from three trees away!' },

  { id: 'muffin-bear', name: 'Honey Bear', species: 'bear', fur: '#75482c', accent: '#e8c499', scarf: '#ff7fb8',
    order: ['mallow', 'smore', 'soup'], story: 'The secret to a wonderful campout is good friends, a crackly fire, and always sharing the last golden marshmallow.' },
  { id: 'pippin-hog', name: 'Pippin Hedgehog', species: 'hedgehog', fur: '#6b5344', accent: '#ebd4be', scarf: '#5cbfff',
    order: ['skewer', 'mallow'], story: 'I knitted tiny wool mittens for all four of my paws, though I keep dropping my roasting stick in them!' },
  { id: 'barnabas', name: 'Barnabas Owl', species: 'owl', fur: '#6b5548', accent: '#e8d8c8', scarf: '#e85d4a',
    order: ['smore', 'soup'], story: 'Tonight a shooting star zipped right past my beak and left a little trail of golden cinnamon dust.' },
  { id: 'maple-fox', name: 'Maple Fox', species: 'fox', fur: '#eb7f38', accent: '#fff7eb', scarf: '#a67aff',
    order: ['mallow', 'skewer', 'soup'], story: 'Every autumn I press my favourite red maple leaves inside a storybook so summer campers can see them.' },
  { id: 'lily-frog', name: 'Lily Frog', species: 'frog', fur: '#6ec758', accent: '#e6fac0', scarf: '#ffd242',
    order: ['soup', 'skewer'], story: 'When raindrops tap on pond leaves, it sounds like a hundred tiny woodland drummers playing a lullaby.' },
  { id: 'gizmo', name: 'Gizmo Raccoon', species: 'raccoon', fur: '#868da3', accent: '#eff1f7', scarf: '#4fd19b',
    order: ['mallow', 'smore'], story: 'I invented a double-decker marshmallow stick out of two twigs and a dandelion stem — works like magic!' },
  { id: 'millie', name: 'Millie Badger', species: 'badger', fur: '#595d6e', accent: '#f7f7f7', scarf: '#ff9642',
    order: ['smore', 'skewer', 'mallow'], story: 'We painted lanterns down by the meadow earlier and watched them float right up beside the crescent moon.' },
  { id: 'hazelnut', name: 'Hazelnut Squirrel', species: 'squirrel', fur: '#b55f2d', accent: '#f5d9b5', scarf: '#ff6b57',
    order: ['soup', 'smore', 'skewer'], story: 'Thank you, Camp Chef! This is the cosiest feast under the stars in the entire forest!' },
];

export function drawCamperPortrait(c, camper, w = 104, h = 104, happy = false) {
  c.clearRect(0, 0, w, h);
  c.save();
  c.translate(w / 2, h * 0.56);
  const s = w / 104;
  c.scale(s, s);
  const ink = '#241812';
  const sp = camper.species;

  // Starlight backdrop dots
  c.fillStyle = '#fff5b888';
  c.beginPath(); c.arc(-34, -36, 1.8, 0, 7); c.arc(36, -32, 2, 0, 7); c.arc(28, -42, 1.4, 0, 7); c.fill();

  // Shoulders & cosy camp scarf
  c.fillStyle = camper.fur; c.strokeStyle = ink; c.lineWidth = 2.4;
  c.beginPath(); c.ellipse(0, 36, 30, 22, 0, 0, 7); c.fill(); c.stroke();
  c.fillStyle = camper.scarf;
  c.beginPath(); c.roundRect(-24, 18, 48, 12, 6); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(8, 24, 10, 18, 4); c.fill(); c.stroke();

  // Species-specific ears/quills
  c.fillStyle = camper.fur;
  if (sp === 'bear' || sp === 'badger' || sp === 'raccoon') {
    for (const d of [-1, 1]) {
      c.beginPath(); c.arc(d * 21, -24, 10, 0, 7); c.fill(); c.stroke();
      c.fillStyle = camper.accent; c.beginPath(); c.arc(d * 21, -24, 5, 0, 7); c.fill();
      c.fillStyle = camper.fur;
    }
  } else if (sp === 'fox' || sp === 'squirrel') {
    for (const d of [-1, 1]) {
      c.beginPath(); c.moveTo(d * 10, -20); c.lineTo(d * 28, -40); c.lineTo(d * 26, -10); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = camper.accent;
      c.beginPath(); c.moveTo(d * 14, -20); c.lineTo(d * 25, -33); c.lineTo(d * 24, -14); c.closePath(); c.fill();
      c.fillStyle = camper.fur;
    }
  } else if (sp === 'owl') {
    for (const d of [-1, 1]) {
      c.beginPath(); c.moveTo(d * 12, -22); c.lineTo(d * 25, -36); c.lineTo(d * 22, -14); c.closePath(); c.fill(); c.stroke();
    }
  } else if (sp === 'hedgehog') {
    c.fillStyle = '#574133';
    for (let i = -3; i <= 3; i++) {
      const a = -Math.PI / 2 + i * 0.34;
      c.beginPath(); c.moveTo(Math.cos(a) * 20, Math.sin(a) * 20 - 4);
      c.lineTo(Math.cos(a) * 37, Math.sin(a) * 37 - 4);
      c.lineTo(Math.cos(a + 0.2) * 20, Math.sin(a + 0.2) * 20 - 4);
      c.fill();
    }
  } else if (sp === 'frog') {
    for (const d of [-1, 1]) {
      c.beginPath(); c.arc(d * 15, -22, 10, 0, 7); c.fill(); c.stroke();
    }
  }

  // Head
  c.fillStyle = sp === 'hedgehog' ? camper.accent : camper.fur;
  c.beginPath(); c.ellipse(0, -4, 27, 24, 0, 0, 7); c.fill(); c.stroke();

  // Facial markings
  if (sp === 'raccoon') {
    c.fillStyle = '#2d3142';
    c.beginPath(); c.ellipse(-11, -6, 10, 7, -0.2, 0, 7); c.ellipse(11, -6, 10, 7, 0.2, 0, 7); c.fill();
  } else if (sp === 'badger') {
    c.fillStyle = camper.accent;
    c.beginPath(); c.ellipse(0, -4, 9, 23, 0, 0, 7); c.fill();
  } else if (sp === 'fox') {
    c.fillStyle = camper.accent;
    c.beginPath(); c.ellipse(-14, 7, 13, 10, 0, 0, 7); c.ellipse(14, 7, 13, 10, 0, 0, 7); c.fill();
  } else if (sp === 'owl') {
    c.fillStyle = camper.accent;
    c.beginPath(); c.arc(-10, -6, 10, 0, 7); c.arc(10, -6, 10, 0, 7); c.fill();
  } else if (sp !== 'frog') {
    c.fillStyle = camper.accent;
    c.beginPath(); c.ellipse(0, 6, 13, 10, 0, 0, 7); c.fill();
  }

  // Eyes
  const eyeY = sp === 'frog' ? -22 : -7;
  const eyeX = sp === 'frog' ? 15 : 10;
  if (happy) {
    c.strokeStyle = ink; c.lineWidth = 2.6;
    for (const d of [-1, 1]) { c.beginPath(); c.arc(d * eyeX, eyeY, 4.5, Math.PI + 0.3, -0.3); c.stroke(); }
  } else {
    c.fillStyle = sp === 'raccoon' ? '#fff' : ink;
    c.beginPath(); c.arc(-eyeX, eyeY, 3.6, 0, 7); c.arc(eyeX, eyeY, 3.6, 0, 7); c.fill();
    if (sp === 'raccoon') {
      c.fillStyle = ink; c.beginPath(); c.arc(-eyeX, eyeY, 2, 0, 7); c.arc(eyeX, eyeY, 2, 0, 7); c.fill();
    }
  }

  // Nose / beak & smile
  if (sp === 'owl') {
    c.fillStyle = '#f5a623';
    c.beginPath(); c.moveTo(-4, -2); c.lineTo(4, -2); c.lineTo(0, 6); c.closePath(); c.fill();
  } else if (sp === 'frog') {
    c.strokeStyle = ink; c.lineWidth = 2.4;
    c.beginPath(); c.arc(0, 0, 12, 0.25, Math.PI - 0.25); c.stroke();
  } else {
    c.fillStyle = ink;
    c.beginPath(); c.ellipse(0, 2, 4.5, 3.2, 0, 0, 7); c.fill();
    c.strokeStyle = ink; c.lineWidth = 2;
    c.beginPath(); c.arc(0, 5, 5, 0.2, Math.PI - 0.2); c.stroke();
  }
  c.restore();
}
