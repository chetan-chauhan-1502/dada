/** Tiny synthesized sounds (no audio files needed). Always call from a click or tap. */
let ctx: AudioContext | null = null;
function ac(): AudioContext {
  const C = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  ctx = ctx ?? new C();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}
export function tone(freq: number, dur = 1.4, vol = 0.15, type: OscillatorType = "sine") {
  try {
    const c = ac(), o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
    o.connect(g); g.connect(c.destination);
    o.start(); o.stop(c.currentTime + dur);
  } catch {}
}
export const bell = () => [523.25, 784, 1046.5, 1568].forEach((f, i) => tone(f, 2.4 - i * 0.35, 0.12 / (i + 1)));
export const tick = () => tone(660, 0.12, 0.05, "triangle");
