// Run state, save slots (localStorage x3) and stat tracking.
import { STARTER_DECK } from './cards.js';
import { buildTrellis } from './trellis-map.js';
import { makeRng } from './rng.js';

export function newRun(seed) {
  const rng = makeRng(seed);
  return {
    seed, screen: 'map', roomId: -1, rooms: buildTrellis(rng),
    hp: 72, maxHp: 72, gold: 99, energyMax: 3,
    deck: STARTER_DECK.map((id) => ({ id, up: false })),
    relics: ['pollen-pouch'], potions: ['growth-tonic'],
    combat: null, reward: null, shop: null, event: null, message: '',
    stats: {
      blooms: 0, bees: 0, kills: 0, wings: 0, maxGold: 99, flawless: 0,
      seasons: 0, deckSize: 12, relics: 1, tripleHarvest: 0, turns: 0,
      cardsPlayed: 0, damageDealt: 0, goldEarned: 0, scoreByWing: [0, 0, 0],
      grade: '', won: false,
    },
    log: ['Wren Halloway opens the Glasshouse Ledger.'],
    companion: 'bram', mood: 'start', brave: false,
  };
}
const KEY = (slot) => `glasshouse-ledger-save-${slot}`;
export function saveRun(slot, run) {
  try {
    const copy = { ...run, combat: null };
    localStorage.setItem(KEY(slot), JSON.stringify(copy));
    return true;
  } catch { return false; }
}
export function loadRun(slot) {
  try {
    const raw = localStorage.getItem(KEY(slot));
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}
export function slotSummary(slot) {
  const run = loadRun(slot);
  if (!run) return null;
  return { hp: run.hp, maxHp: run.maxHp, gold: run.gold, rooms: run.rooms.filter((r) => r.done).length, deck: run.deck.length };
}
export function syncStats(run) {
  run.stats.deckSize = run.deck.length;
  run.stats.relics = run.relics.length;
  run.stats.maxGold = Math.max(run.stats.maxGold, run.gold);
}
// Total ledger score: wing scores plus blooms, kills, bees, gold and HP.
export function totalScore(run) {
  const s = run.stats;
  return s.scoreByWing.reduce((a, b) => a + b, 0)
    + s.blooms * 25 + s.kills * 20 + s.bees * 2 + run.gold + run.hp * 3;
}
