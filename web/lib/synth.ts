// A tiny Web Audio synth for click-to-hear notes (piano keys, fretboard dots).
let ctx: AudioContext | null = null;

export function playMidi(midi: number, seconds = 1.4) {
  ctx ??= new AudioContext();
  const t = ctx.currentTime;
  const freq = 440 * 2 ** ((midi - 69) / 12);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.35, t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + seconds);
  gain.connect(ctx.destination);
  for (const [mult, type, level] of [
    [1, 'triangle', 1],
    [2, 'sine', 0.25],
  ] as const) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq * mult;
    g.gain.value = level;
    osc.connect(g).connect(gain);
    osc.start(t);
    osc.stop(t + seconds + 0.1);
  }
}

export function audioContext() {
  ctx ??= new AudioContext();
  return ctx;
}

// Schedule a note at an AudioContext time (for sequenced playback).
export function scheduleNote(
  midi: number,
  when: number,
  seconds: number,
  { level = 0.3, type = 'triangle' as OscillatorType } = {},
) {
  const c = audioContext();
  const freq = 440 * 2 ** ((midi - 69) / 12);
  const gain = c.createGain();
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(level, when + 0.01);
  gain.gain.setValueAtTime(level, when + Math.max(0.02, seconds * 0.6));
  gain.gain.exponentialRampToValueAtTime(0.0001, when + seconds);
  gain.connect(c.destination);
  const osc = c.createOscillator();
  osc.type = type;
  osc.frequency.value = freq;
  osc.connect(gain);
  osc.start(when);
  osc.stop(when + seconds + 0.05);
}

export function scheduleClick(when: number, accent: boolean) {
  const c = audioContext();
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.frequency.value = accent ? 1600 : 1100;
  gain.gain.setValueAtTime(accent ? 0.25 : 0.15, when);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.05);
  osc.connect(gain).connect(c.destination);
  osc.start(when);
  osc.stop(when + 0.06);
}
