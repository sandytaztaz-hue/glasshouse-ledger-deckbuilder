// Shared app context: current run, RNG stream and the re-render hook.
import { makeRng } from './rng.js';

export const app = {
  run: null,
  rng: makeRng(20261212),
  toast: '',
  overlay: null, // 'deck' | 'help' | null
  rerender: () => {},
  act: () => {},
};
// Transient toast message shown over the current screen.
export function showToast(text) {
  app.toast = text;
  app.rerender();
  setTimeout(() => { if (app.toast === text) { app.toast = ''; app.rerender(); } }, 2600);
}
