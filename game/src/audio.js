// WebAudio music + SFX, all synthesized — no external files.
let ctx = null;
let musicTimer = null;
let step = 0;
const SCALE = [261.6, 293.7, 329.6, 392.0, 440.0, 523.3, 587.3, 659.3];
function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur, type = 'triangle', vol = 0.08, when = 0) {
  const ac = ensure();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(vol, ac.currentTime + when);
  gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + when + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(ac.currentTime + when);
  osc.stop(ac.currentTime + when + dur + 0.02);
}
export const sfx = {
  play: () => tone(520, 0.12),
  plant: () => { tone(330, 0.15, 'sine'); tone(495, 0.2, 'sine', 0.07, 0.08); },
  bloom: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.3, 'sine', 0.09, i * 0.07)),
  hit: () => tone(140, 0.15, 'sawtooth', 0.06),
  bee: () => tone(880, 0.25, 'square', 0.025),
  coin: () => { tone(988, 0.1, 'square', 0.04); tone(1319, 0.18, 'square', 0.04, 0.07); },
  hurt: () => tone(196, 0.25, 'sawtooth', 0.07),
  win: () => [392, 523, 659, 784].forEach((f, i) => tone(f, 0.4, 'triangle', 0.09, i * 0.12)),
  click: () => tone(700, 0.05, 'sine', 0.04),
};
// Gentle pentatonic glasshouse loop, started on the first user action.
export function startMusic() {
  if (musicTimer || !ensure()) return;
  const melody = [0, 2, 4, 2, 5, 4, 2, 1, 0, 2, 4, 7, 5, 4, 2, -1];
  musicTimer = setInterval(() => {
    const note = melody[step % melody.length];
    if (note >= 0) tone(SCALE[note], 0.5, 'triangle', 0.035);
    if (step % 4 === 0) tone(SCALE[0] / 2, 0.9, 'sine', 0.05);
    step += 1;
  }, 420);
}
export function stopMusic() {
  if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
}
