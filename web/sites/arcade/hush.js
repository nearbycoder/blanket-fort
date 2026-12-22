// Machines that are playing themselves must not make a noise.
import * as fort from '/shared/fort.js';
export const hush = { on: false };
export const beep = (...a) => { if (!hush.on) fort.beep(...a); };
export const sound = Object.fromEntries(Object.entries(fort.sound).map(([k, f]) => [k, (...a) => { if (!hush.on) f(...a); }]));
