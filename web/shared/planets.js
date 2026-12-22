// Where the planets are, from NASA/JPL's approximate orbital elements
// (good to a fraction of a degree for 1800-2050) and a short Moon formula.
const R = Math.PI / 180, norm = (d) => ((d % 360) + 360) % 360;
// a, e, i, L, long. of perihelion, node, then change per century
const E = {
  Mercury: [.38709927, .20563593, 7.00497902, 252.2503235, 77.45779628, 48.33076593, 1.906e-5, -.00594749, 149472.67411175, .16047689, -.12534081],
  Venus: [.72333566, .00677672, 3.39467605, 181.9790995, 131.60246718, 76.67984255, -4.107e-5, -.0007889, 58517.81538729, .00268329, -.27769418],
  Earth: [1.00000261, .01671123, -.00001531, 100.46457166, 102.93768193, 0, -4.392e-5, -.01294668, 35999.37244981, .32327364, 0],
  Mars: [1.52371034, .0933941, 1.84969142, -4.55343205, -23.94362959, 49.55953891, 7.882e-5, -.00813131, 19140.30268499, .44441088, -.29257343],
  Jupiter: [5.202887, .04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909, -.00013253, -.00183714, 3034.74612775, .21252668, .20469106],
  Saturn: [9.53667594, .05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448, -.00050991, .00193609, 1222.49362201, -.41897216, -.28867794],
  Uranus: [19.18916464, .04725744, .77263783, 313.23810451, 170.9542763, 74.01692503, -4.397e-5, -.00242939, 428.48202785, .40805281, .04240589],
  Neptune: [30.06992276, .00859048, 1.77004347, -55.12002969, 44.96476227, 131.78422574, 5.105e-5, .00035372, 218.45945325, -.32241464, -.00508664],
};
export const NAMES = Object.keys(E);
export const days = (date) => (date - Date.UTC(2000, 0, 1, 12)) / 864e5;
// Position around the Sun, in Earth-Sun distances, on the plane of Earth's orbit
export function place(name, d) {
  const T = d / 36525, [a, e0, i0, L0, w0, n0, de, di, dL, dw, dn] = E[name], e = e0 + de * T, i = (i0 + di * T) * R, w = w0 + dw * T, n = (n0 + dn * T) * R, M = norm(L0 + dL * T - w) * R, o = w * R - n;
  let A = M; for (let k = 0; k < 8; k++) A -= (A - e * Math.sin(A) - M) / (1 - e * Math.cos(A));
  const x = a * (Math.cos(A) - e), y = a * Math.sqrt(1 - e * e) * Math.sin(A), c = Math.cos, s = Math.sin;
  return [(c(o) * c(n) - s(o) * s(n) * c(i)) * x + (-s(o) * c(n) - c(o) * s(n) * c(i)) * y, (c(o) * s(n) + s(o) * c(n) * c(i)) * x + (-s(o) * s(n) + c(o) * c(n) * c(i)) * y, s(o) * s(i) * x + c(o) * s(i) * y];
}
const equatorial = ([x, y, z]) => { const t = 23.4393 * R, Y = y * Math.cos(t) - z * Math.sin(t), Z = y * Math.sin(t) + z * Math.cos(t); return [Math.atan2(Y, x) / R, Math.atan2(Z, Math.hypot(x, Y)) / R]; };
export function seen(name, d) { const p = place(name, d), q = place('Earth', d); return equatorial(p.map((v, i) => v - q[i])); }
export const sun = (d) => equatorial(place('Earth', d).map((v) => -v));
export function moon(d) {
  const M = (134.963 + 13.064993 * d) * R, F = (93.272 + 13.22935 * d) * R, lon = (218.316 + 13.176396 * d + 6.289 * Math.sin(M)) * R, lat = 5.128 * Math.sin(F) * R;
  const v = [Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat)], e = place('Earth', d), s = Math.atan2(-e[1], -e[0]);
  return { at: equatorial(v), phase: norm((lon - s) / R) };
}
export const phaseName = (p) => ['New Moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous', 'Full Moon', 'Waning gibbous', 'Last quarter', 'Waning crescent'][Math.round(p / 45) % 8];
// Turns a place in the sky into compass direction and height for someone standing at lat, lon
export function horizon([ra, dec], d, lat, lon) {
  const H = (norm(280.46061837 + 360.98564736629 * d + lon) - ra) * R, a = dec * R, l = lat * R;
  const alt = Math.asin(Math.sin(a) * Math.sin(l) + Math.cos(a) * Math.cos(l) * Math.cos(H));
  return [norm(Math.atan2(-Math.cos(a) * Math.sin(H), Math.sin(a) * Math.cos(l) - Math.cos(a) * Math.sin(l) * Math.cos(H)) / R), alt / R];
}
