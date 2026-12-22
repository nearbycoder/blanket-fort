// Blanket Fort Music Engine: live look-ahead sequencer, cross-fader & offline renderer.
// Contract:
//   export const SONGS : { [id]: { name, mood } }
//   export function band(ctx, destination) -> { play(id, {fade}), stop({fade}), volume(v), get playing() }
//   export function render(ctx, id, seconds)

import { createMasterBus, createInstruments } from './instruments.js';
import { HOME_SONGS } from './songs/home.js';
import { EXPLORE_SONGS } from './songs/explore.js';
import { PLAY_SONGS } from './songs/play.js';

const ALL_SONGS = [...HOME_SONGS, ...EXPLORE_SONGS, ...PLAY_SONGS];
const SONG_MAP = new Map(ALL_SONGS.map((s) => [s.id, s]));

export const SONGS = Object.fromEntries(
  ALL_SONGS.map((s) => [s.id, { name: s.name, mood: s.mood }]),
);

const LOOKAHEAD_SEC = 0.42; // schedule ~0.42 s ahead for rock-solid timing
const TICK_MS = 95;

// Lightweight seeded PRNG so renders are musical & repeatable while live loops vary gently.
function makeRng(seed) {
  let a = (seed >>> 0) || 1;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function resolveSong(id) {
  return SONG_MAP.get(id) ?? SONG_MAP.get('fort');
}

function stepDuration(song) {
  return 60 / (song.bpm * song.stepsPerBeat);
}

function totalStepsOf(song) {
  return song.totalBars * song.beatsPerBar * song.stepsPerBeat;
}

function swingOffset(song, stepInTrack, sd) {
  if (!song.swing) return 0;
  // Delay odd steps slightly for musical swing feel
  return (stepInTrack % 2 === 1) ? sd * song.swing : 0;
}

// Create a self-contained song playback session feeding into `bus`.
function createSession(ctx, bus, song, fadeIn, onNaturalEnd, from = 0) {
  const now = ctx.currentTime;
  const sd = stepDuration(song);
  const totalSteps = totalStepsOf(song);

  // Per-session dry/wet/delay mix feeding into shared master bus.
  // Fading sessionGain smoothly fades dry + reverb/delay sends cleanly.
  const dryGain = ctx.createGain();
  const wetGain = ctx.createGain();
  const delayGain = ctx.createGain();

  const songDry = ctx.createGain();
  const songWet = ctx.createGain();
  const songDelay = ctx.createGain();
  const sessionGain = ctx.createGain();

  const revAmt = song.reverb ?? 0.32;
  const delAmt = song.delay?.wet ?? 0.10;
  songDry.gain.value = 1.0;
  songWet.gain.value = revAmt;
  songDelay.gain.value = delAmt;

  dryGain.connect(songDry).connect(sessionGain);
  wetGain.connect(songWet);
  delayGain.connect(songDelay);

  // Route dry -> bus.dryIn, wet -> bus.wetIn, delay -> bus.delayIn via sessionFade
  const wetFade = ctx.createGain();
  const delayFade = ctx.createGain();
  const targetGain = song.gain ?? 1.0;

  const startVal = fadeIn > 0.01 ? 0.0001 : targetGain;
  sessionGain.gain.setValueAtTime(startVal, now);
  wetFade.gain.setValueAtTime(startVal, now);
  delayFade.gain.setValueAtTime(startVal, now);

  if (fadeIn > 0.01) {
    sessionGain.gain.linearRampToValueAtTime(targetGain, now + fadeIn);
    wetFade.gain.linearRampToValueAtTime(targetGain, now + fadeIn);
    delayFade.gain.linearRampToValueAtTime(targetGain, now + fadeIn);
  }

  sessionGain.connect(bus.dryIn);
  songWet.connect(wetFade).connect(bus.wetIn);
  songDelay.connect(delayFade).connect(bus.delayIn);

  // Gently tune bus delay time & feedback for the active song
  if (song.delay) {
    try {
      bus.delayNode.delayTime.setTargetAtTime(song.delay.time, now, 0.08);
      bus.delayFb.gain.setTargetAtTime(song.delay.feedback, now, 0.08);
    } catch { /* ignore on offline contexts if needed */ }
  }

  const inst = createInstruments(ctx, dryGain, wetGain, delayGain);
  const state = { loop: 0, rng: makeRng((Date.now() ^ (song.id.charCodeAt(0) * 2654435761)) >>> 0) };

  // `from` seconds in: start on the nearest bar, so the tune carries on when a page changes
  const barSteps = song.beatsPerBar * song.stepsPerBeat;
  let step = song.loop ? (Math.round(from / sd / barSteps) * barSteps) % totalSteps : 0;
  let nextTime = now + 0.04;
  let timer = null;
  let cleanupTimer = null;
  let endTimer = null;
  let disposed = false;
  let fadingOut = false;

  function disconnectAll() {
    if (disposed) return;
    disposed = true;
    if (timer !== null) { clearInterval(timer); timer = null; }
    if (cleanupTimer !== null) { clearTimeout(cleanupTimer); cleanupTimer = null; }
    if (endTimer !== null) { clearTimeout(endTimer); endTimer = null; }
    inst.destroy?.();
    for (const n of [dryGain, wetGain, delayGain, songDry, songWet, songDelay, sessionGain, wetFade, delayFade]) {
      try { n.disconnect(); } catch { /* already disconnected */ }
    }
  }

  function schedule() {
    if (disposed || fadingOut) return;
    const cur = ctx.currentTime;

    // Handle throttled timers (e.g. background tab): skip cleanly, NEVER bunch up notes!
    if (nextTime < cur - 0.15) {
      const missed = Math.floor((cur - nextTime) / sd) + 1;
      step += missed;
      nextTime += missed * sd;
      if (nextTime < cur + 0.02) nextTime = cur + 0.02;
      if (!song.loop && step >= totalSteps) {
        if (timer !== null) { clearInterval(timer); timer = null; }
        onNaturalEnd?.(session);
        return;
      }
      if (song.loop && step >= totalSteps) {
        state.loop += Math.floor(step / totalSteps);
        step = step % totalSteps;
      }
    }

    const horizon = cur + LOOKAHEAD_SEC;
    while (nextTime < horizon) {
      if (step >= totalSteps) {
        if (song.loop) {
          step = 0;
          state.loop++;
        } else {
          // Non-looping song (e.g. party) finished scheduling; wait for tail then release!
          if (timer !== null) { clearInterval(timer); timer = null; }
          const tailWaitMs = Math.max(200, Math.round((nextTime - cur + 1.1) * 1000));
          endTimer = setTimeout(() => {
            endTimer = null;
            onNaturalEnd?.(session);
          }, tailWaitMs);
          break;
        }
      }

      const playTime = nextTime + swingOffset(song, step, sd);
      song.step(step, playTime, sd, inst, state);
      step++;
      nextTime += sd;
    }
  }

  // Start look-ahead scheduler
  schedule();
  timer = setInterval(schedule, TICK_MS);

  const session = {
    id: song.id,
    get at() { return Math.max(0, step * sd - (nextTime - ctx.currentTime)); },
    fadeOut(fadeSec = 0.8, onDone) {
      if (disposed) { onDone?.(); return; }
      fadingOut = true;
      if (timer !== null) { clearInterval(timer); timer = null; }
      if (endTimer !== null) { clearTimeout(endTimer); endTimer = null; }
      if (cleanupTimer !== null) { clearTimeout(cleanupTimer); cleanupTimer = null; }

      const t = ctx.currentTime;
      const f = Math.max(0.02, fadeSec);
      for (const g of [sessionGain.gain, wetFade.gain, delayFade.gain]) {
        try {
          g.cancelScheduledValues(t);
          g.setValueAtTime(Math.max(0.0001, g.value), t);
          g.linearRampToValueAtTime(0, t + f);
        } catch { /* ignore */ }
      }
      cleanupTimer = setTimeout(() => {
        cleanupTimer = null;
        disconnectAll();
        onDone?.();
      }, Math.round((f + 0.12) * 1000));
    },
    destroyNow() {
      disconnectAll();
    },
  };

  return session;
}

// Live band controller.
export function band(ctx, destination = ctx.destination) {
  let bus = null;
  let vol = 1.0;
  let current = null;
  const fading = new Set();
  let busCleanupTimer = null;

  function ensureBus() {
    if (busCleanupTimer !== null) {
      clearTimeout(busCleanupTimer);
      busCleanupTimer = null;
    }
    if (!bus) bus = createMasterBus(ctx, destination, vol);
    return bus;
  }

  function maybeReleaseBus() {
    if (current || fading.size > 0 || !bus) return;
    // Allow a brief reverb tail grace period, then tear down every bus node cleanly
    if (busCleanupTimer !== null) clearTimeout(busCleanupTimer);
    busCleanupTimer = setTimeout(() => {
      busCleanupTimer = null;
      if (!current && fading.size === 0 && bus) {
        bus.destroy();
        bus = null;
      }
    }, 250);
  }

  return {
    play(id, { fade = 1.2, from = 0 } = {}) {
      const song = resolveSong(id);
      // If already playing this looping song, keep it flowing seamlessly
      if (current && current.id === song.id && song.loop) return;

      const activeBus = ensureBus();

      // Cross-fade out previous session if any
      if (current) {
        const prev = current;
        current = null;
        fading.add(prev);
        prev.fadeOut(fade, () => {
          fading.delete(prev);
          maybeReleaseBus();
        });
      }

      const fadeIn = song.loop ? fade : Math.min(fade, 0.04);
      const sess = createSession(ctx, activeBus, song, fadeIn, (ended) => {
        if (current === ended) {
          current = null;
        }
        ended.destroyNow();
        maybeReleaseBus();
      }, from);
      current = sess;
    },

    stop({ fade = 0.8 } = {}) {
      if (current) {
        const prev = current;
        current = null;
        fading.add(prev);
        prev.fadeOut(fade, () => {
          fading.delete(prev);
          maybeReleaseBus();
        });
      } else {
        maybeReleaseBus();
      }
    },

    volume(v) {
      if (v === undefined) return vol;
      vol = Math.max(0, Math.min(2, Number(v) || 0));
      if (bus) bus.setVolume(vol, ctx.currentTime);
      return vol;
    },

    // How far into the song we are, in seconds
    get at() {
      return current ? current.at : 0;
    },

    get playing() {
      return current ? current.id : null;
    },
  };
}

// Offline renderer: schedules the entire song up front onto an OfflineAudioContext (or AudioContext).
export function render(ctx, id, seconds, destination = ctx.destination) {
  const song = resolveSong(id);
  const bus = createMasterBus(ctx, destination, 1.0);

  const dryGain = ctx.createGain();
  const wetGain = ctx.createGain();
  const delayGain = ctx.createGain();
  const masterTrim = ctx.createGain();
  const wetTrim = ctx.createGain();
  const delayTrim = ctx.createGain();

  const g = song.gain ?? 1.0;
  masterTrim.gain.value = g;
  wetTrim.gain.value = g * (song.reverb ?? 0.32);
  delayTrim.gain.value = g * (song.delay?.wet ?? 0.10);

  if (song.delay) {
    bus.delayNode.delayTime.setValueAtTime(song.delay.time, 0);
    bus.delayFb.gain.setValueAtTime(song.delay.feedback, 0);
  }

  dryGain.connect(masterTrim).connect(bus.dryIn);
  wetGain.connect(wetTrim).connect(bus.wetIn);
  delayGain.connect(delayTrim).connect(bus.delayIn);

  const inst = createInstruments(ctx, dryGain, wetGain, delayGain);
  const sd = stepDuration(song);
  const totalSteps = totalStepsOf(song);
  const state = { loop: 0, rng: makeRng(0x52454e44 ^ (song.id.charCodeAt(0) * 1337)) };

  const startOffset = 0.02;
  let t = startOffset;
  let step = 0;

  while (t < seconds) {
    if (step >= totalSteps) {
      if (song.loop) {
        step = 0;
        state.loop++;
      } else {
        break;
      }
    }
    const playTime = t + swingOffset(song, step, sd);
    if (playTime < seconds) {
      song.step(step, playTime, sd, inst, state);
    }
    step++;
    t += sd;
  }

  // Gentle anti-click fade-out at the very end of the rendered clip (if looping)
  if (song.loop && seconds > 0.2) {
    bus.master.gain.setValueAtTime(1.0, Math.max(0, seconds - 0.08));
    bus.master.gain.linearRampToValueAtTime(0, seconds);
  }
}
