// Standard Atmosphere physics model (0..120 km) and 16 collectible readings.

export const MAX_ALT = 120; // km

export const LAYERS = [
  {
    id: 'troposphere', name: 'Troposphere', min: 0, max: 12,
    skyTop: '#2a7de1', skyBot: '#9fd8ff',
    blurb: 'All Earth’s weather, rain clouds, birds, and passenger jets live here! Air gets colder as you climb.',
  },
  {
    id: 'stratosphere', name: 'Stratosphere', min: 12, max: 50,
    skyTop: '#0d2259', skyBot: '#1f5ec4',
    blurb: 'Home of the protective Ozone Layer! Absorbing sunlight makes the upper stratosphere warm up again.',
  },
  {
    id: 'mesosphere', name: 'Mesosphere', min: 50, max: 85,
    skyTop: '#070d26', skyBot: '#11255e',
    blurb: 'The coldest layer of Earth’s sky (-90°C)! Shooting stars burn up brightly when meteors hit this air.',
  },
  {
    id: 'thermosphere', name: 'Thermosphere', min: 85, max: 110,
    skyTop: '#030612', skyBot: '#091538',
    blurb: 'Past the 100 km Kármán Line! Shimmering green & violet Auroras dance here while satellites orbit above.',
  },
  {
    id: 'exosphere', name: 'Exosphere', min: 110, max: 120,
    skyTop: '#01030a', skyBot: '#050a1e',
    blurb: 'The whisper-thin frontier where Earth’s atmosphere fades gently into outer space!',
  },
];

export function layerFor(altKm) {
  return LAYERS.find((l) => altKm >= l.min && altKm < l.max) || LAYERS[LAYERS.length - 1];
}

// Piecewise realistic atmospheric temperature (°C) vs altitude (km)
export function tempAt(altKm) {
  const pts = [
    [0, 20],
    [12, -56],
    [20, -56],
    [48, -2],
    [52, -2],
    [85, -90],
    [92, -88],
    [110, 85],
    [120, 175],
  ];
  for (let i = 0; i < pts.length - 1; i++) {
    const [a0, t0] = pts[i], [a1, t1] = pts[i + 1];
    if (altKm <= a1) {
      const f = (altKm - a0) / Math.max(0.001, a1 - a0);
      return t0 + (t1 - t0) * f;
    }
  }
  return 175;
}

// Realistic exponential air pressure drop (hPa) from 1013.25 hPa at sea level
export function pressureAt(altKm) {
  return 1013.25 * Math.exp(-altKm / 7.4);
}

// Wind shear (km/h): strong jet stream near 10 km, calm lower stratosphere, upper-level waves
export function windAt(altKm) {
  const jet = 165 * Math.exp(-Math.pow((altKm - 10.5) / 3.2, 2));
  const strat = 68 * Math.exp(-Math.pow((altKm - 52) / 14, 2));
  const base = 14 + 12 * Math.sin(altKm * 0.25);
  return Math.max(5, base + jet + strat);
}

// Balloon diameter in meters as outside pressure plunges (starts ~2.2 m, swells to ~13 m!)
export function balloonDiameter(altKm, fill = 1) {
  const pRatio = 1013.25 / Math.max(0.35, pressureAt(Math.min(altKm, 65)));
  const ideal = 2.1 * Math.cbrt(pRatio) * (0.85 + fill * 0.25);
  return Math.min(13.5, ideal);
}

// 16 atmospheric readings to capture across the flight!
export const READINGS = [
  { id: 'r01', alt: 2.2, tol: 2.2, icon: '☁️', name: 'Cumulus Cloud Deck', fact: 'Fluffy cumulus clouds form when warm rising air cools enough for water vapour to condense.' },
  { id: 'r02', alt: 6.5, tol: 2.5, icon: '🏔️', name: 'Mountain Peak Winds', fact: 'At 6.5 km the air holds less than half as much oxygen as at the meadow!' },
  { id: 'r03', alt: 10.2, tol: 2.5, icon: '✈️', name: 'Jet Stream Highway', fact: 'Ribbons of 180 km/h winds blow near 10 km — passenger jets ride them to save fuel!' },
  { id: 'r04', alt: 12.8, tol: 2.5, icon: '🧊', name: 'Tropopause Lid', fact: 'At the Tropopause, tall thunderclouds flatten out like anvils because the air above stops cooling.' },
  { id: 'r05', alt: 19.5, tol: 3.5, icon: '🛩️', name: 'High-Altitude Research Jet', fact: 'Special long-winged science planes cruise at 20 km where skies are deep sapphire blue.' },
  { id: 'r06', alt: 26.0, tol: 4.5, icon: '🛡️', name: 'Ozone Shield Peak', fact: 'Ozone molecules (O₃) absorb harmful UV rays from the Sun, warming the stratosphere!' },
  { id: 'r07', alt: 34.0, tol: 4.5, icon: '🌈', name: 'Mother-of-Pearl Clouds', fact: 'Rare nacreous clouds glow rainbow-iridescent in the frigid polar stratosphere.' },
  { id: 'r08', alt: 43.0, tol: 4.5, icon: '🎈', name: 'Super-Balloon Expansion', fact: 'Outside air pressure is less than 1% of ground pressure, stretching the balloon huge!' },
  { id: 'r09', alt: 50.0, tol: 4.5, icon: '🌡️', name: 'Stratopause Warm Ridge', fact: 'Here the temperature peaks near 0°C before plunging sharply again above 50 km.' },
  { id: 'r10', alt: 60.0, tol: 5.0, icon: '⚡', name: 'Red Sprite Lightning', fact: 'Red sprites are giant jellyfish-shaped electrical flashes flickering high above thunderstorms!' },
  { id: 'r11', alt: 73.0, tol: 5.5, icon: '☄️', name: 'Meteor Trail Zone', fact: 'Pebble-sized space dust zipping at 50 km/s glows white-hot as shooting stars here!' },
  { id: 'r12', alt: 82.0, tol: 5.0, icon: '❄️', name: 'Noctilucent Ice Clouds', fact: 'Earth’s highest clouds — wispy electric-blue ice crystals shining after sunset at -90°C!' },
  { id: 'r13', alt: 94.0, tol: 5.5, icon: '🌌', name: 'Aurora Curtain', fact: 'Solar wind particles collide with oxygen & nitrogen atoms to paint glowing green and violet ribbons!' },
  { id: 'r14', alt: 100.5, tol: 5.0, icon: '🚀', name: 'Kármán Space Line', fact: 'At 100 km, the air is too thin for airplane wings to fly — the official border of outer space!' },
  { id: 'r15', alt: 114.0, tol: 6.5, icon: '🛰️', name: 'Exosphere Starlight', fact: 'Above 110 km, Earth’s curved blue limb glows brightly against an ink-black starfield.' },
  { id: 'r16', alt: 0.4, tol: 1.5, needDescent: true, icon: '🪂', name: 'Safe Parachute Recovery', fact: 'Real weather balloons carry GPS radiosondes so meteorologists can recover and reuse them!' },
];
