// Where a plate or a drum stands still when it sings. Sand collects in the still places.
const { PI, cos, sin, hypot, atan2 } = Math, J = (m, x) => { let s = 0; for (let i = 0; i < 40; i++) { const t = (i + .5) * PI / 40; s += cos(m * t - x * sin(t)); } return s / 40; };
// square plate held in the middle: [n, m, sign]. Drum: [m, where the rim is]
export const PLATE = [
  [1, 2, -1], [1, 2, 1], [2, 2, 1], [1, 3, -1], [1, 3, 1], [2, 3, -1],
  [2, 3, 1], [1, 4, -1], [1, 4, 1], [3, 3, 1], [2, 4, -1], [2, 4, 1],
  [3, 4, -1], [3, 4, 1], [1, 5, -1], [1, 5, 1], [2, 5, -1], [2, 5, 1],
  [4, 4, 1], [3, 5, -1], [3, 5, 1], [1, 6, -1], [1, 6, 1], [2, 6, -1],
  [2, 6, 1], [4, 5, -1], [4, 5, 1], [3, 6, -1], [3, 6, 1], [1, 7, -1],
  [1, 7, 1], [5, 5, 1], [4, 6, -1], [4, 6, 1], [2, 7, -1], [5, 7, 1],
];
export const DRUM = [
  [1, 3.832], [2, 5.136], [0, 5.52], [3, 6.38], [1, 7.016], [4, 7.588],
  [2, 8.417], [0, 8.654], [5, 8.771], [3, 9.761], [6, 9.936], [1, 10.173],
  [4, 11.065], [7, 11.086], [2, 11.62], [0, 11.792], [8, 12.225], [5, 12.339],
  [3, 13.015], [1, 13.324], [9, 13.354], [6, 13.589], [4, 14.373], [2, 14.796],
  [7, 14.821], [0, 14.931], [5, 15.7], [8, 16.038], [3, 16.223], [1, 16.471],
];
export const hum = {
  plate: (i) => 155 * (1560 / 155) ** ((i + .5) / PLATE.length),
  drum: (i) => 155 * (670 / 155) ** ((i + .5) / DRUM.length),
};
export const SIZE = 100, inside = { plate: (x, y) => x > 0 && y > 0 && x < 1 && y < 1, drum: (x, y) => hypot(x - .5, y - .5) < .49 };
export function field(kind, i) { const g = new Float32Array(SIZE * SIZE); let top = 0; for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) { const u = (x + .5) / SIZE, v = (y + .5) / SIZE; let q; if (kind === 'plate') { const [n, m, s] = PLATE[i]; q = cos(n * PI * u) * cos(m * PI * v) + s * cos(m * PI * u) * cos(n * PI * v); } else { const r = hypot(u - .5, v - .5) * 2, [m, z] = DRUM[i]; q = r > 1 ? 0 : J(m, z * r) * cos(m * atan2(v - .5, u - .5)); } q = Math.abs(q); g[y * SIZE + x] = q; top = Math.max(top, q); } for (let k = 0; k < g.length; k++) g[k] /= top || 1; return g; }
