export const STATIONS = [
  {
    id: 'tromso', name: 'Tromsø, Norway', short: 'Tromsø', lat: '69.6° N', kind: 'Aurora Borealis',
    style: 'fjord', domeX: 0.72, reflect: true,
    note: 'Perched above Arctic fjords right inside the northern auroral oval—even calm solar winds paint emerald ribbons here.',
  },
  {
    id: 'reykjavik', name: 'Reykjavik, Iceland', short: 'Reykjavik', lat: '64.1° N', kind: 'Aurora Borealis',
    style: 'volcano', domeX: 0.28, reflect: true,
    note: 'Dark volcanic ridges and basalt sea stacks frame shimmering curtains dancing over the North Atlantic.',
  },
  {
    id: 'fairbanks', name: 'Fairbanks, Alaska', short: 'Fairbanks', lat: '64.8° N', kind: 'Aurora Borealis',
    style: 'spruce', domeX: 0.66, reflect: false,
    note: 'Clear dry interior skies above snow-dusted black spruce peaks make Fairbanks a classic aurora-chasing summit.',
  },
  {
    id: 'yellowknife', name: 'Yellowknife, Canada', short: 'Yellowknife', lat: '62.5° N', kind: 'Aurora Borealis',
    style: 'lake', domeX: 0.32, reflect: true,
    note: 'Mirror-smooth Great Slave Lake doubles the show, reflecting bright green and violet ribbons straight below your boots!',
  },
  {
    id: 'ushuaia', name: 'Ushuaia, Argentina', short: 'Ushuaia', lat: '54.8° S', kind: 'Aurora Australis',
    style: 'andes', domeX: 0.74, reflect: true,
    note: 'At the snowy tip of South America, strong southward geomagnetic storms bring rare crimson-and-green Southern Lights.',
  },
  {
    id: 'mcmurdo', name: 'McMurdo, Antarctica', short: 'McMurdo', lat: '77.8° S', kind: 'Aurora Australis',
    style: 'ice', domeX: 0.36, reflect: false,
    note: 'Beneath towering Mount Erebus on Ross Island, polar winter nights stretch for months beneath glowing southern crowns!',
  },
];

export const SCIENCE_NOTES = [
  {
    title: 'Solar Wind (300–900 km/s)',
    color: '#ffd24d',
    body: 'The Sun constantly breathes out a fast stream of charged electrons and protons called the solar wind. Faster gusts carry more energy and drive bright, rapidly rippling curtains!',
  },
  {
    title: 'Geomagnetic Tilt — IMF Bz (-15 to +10 nT)',
    color: '#4de6b8',
    body: 'Earth is wrapped in a protective magnetic shield. When the solar wind\'s magnetic field points Southward (negative Bz), it locks onto Earth\'s field like opposite magnets and pours particles toward both poles!',
  },
  {
    title: 'Oxygen Green (100–200 km · 557.7 nm)',
    color: '#34f29a',
    body: 'The most famous emerald-lime aurora color happens when energetic electrons bump oxygen atoms about 120 km up, releasing a glowing green photon.',
  },
  {
    title: 'High-Altitude Oxygen Red (200–300 km · 630.0 nm)',
    color: '#f25774',
    body: 'Way up where air is super thin, excited oxygen atoms take nearly two whole minutes to release deep ruby-crimson light along the very top of tall auroral curtains.',
  },
  {
    title: 'Nitrogen Violet & Blue (90–105 km · 427.8 nm)',
    color: '#a36bff',
    body: 'Extra-fast electrons dive deep into the lower sky and strike nitrogen molecules, lighting up sparkling magenta, violet, and cobalt-blue fringes along the bottom edge!',
  },
  {
    title: 'Borealis vs. Australis',
    color: '#5ec9ff',
    body: 'Auroras happen simultaneously around BOTH poles in glowing rings called auroral ovals—Aurora Borealis in the North, and Aurora Australis in the South.',
  },
];
