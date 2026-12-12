// Deterministic screenshot states (?shot=cover|map|draft|results) so the
// four judging frames always show a dense, readable mid-run moment.
import { makeRng } from './rng.js';
import { newRun } from './state.js';
import { startCombat } from './combat.js';
import { makeShop, draftChoices } from './flow.js';

function richRun() {
  const run = newRun(20261212);
  run.hp = 58; run.gold = 214;
  run.relics = ['pollen-pouch', 'brass-watering-can', 'beekeepers-veil', 'golden-trowel', 'ledger-of-seasons'];
  run.potions = ['growth-tonic', 'bee-bottle'];
  run.deck = [
    'trowel-swipe', 'pruning-shears', 'seed-sunflower', 'seed-rose', 'seed-orchid',
    'apron-guard', 'fern-screen', 'bee-sting-volley', 'seed-lavender', 'seed-bluebell',
    'compost-tea', 'seed-pumpkin', 'sickle-arc', 'pollinator-call', 'seed-mint',
    'terracotta-wall', 'glass-shard', 'seed-foxglove',
  ].map((id, i) => ({ id, up: i % 5 === 0 }));
  run.stats = {
    ...run.stats, blooms: 9, bees: 23, kills: 14, wings: 1, maxGold: 260,
    seasons: 17, cardsPlayed: 64, damageDealt: 512, goldEarned: 388,
    scoreByWing: [860, 540, 0], grade: 'A', won: true,
  };
  return run;
}
export function shotState(name) {
  const rng = makeRng(987654);
  const run = richRun();
  if (name === 'cover') {
    run.roomId = 9; // Orchid Wing elite
    run.rooms.forEach((r, i) => { r.done = i < 9; });
    run.companion = 'tamsin'; run.mood = 'battle';
    const combat = startCombat(run, rng, 'elite', 1);
    // Cover shows three pests: elite + two orchid-wing companions.
    const extra = { ...combat.foes[1] };
    extra.name = 'Fungus Gnat Cloud';
    extra.body = 'gnat';
    extra.hp = 24; extra.maxHp = 32; extra.poison = 0; extra.vuln = 0;
    extra.pattern = [['debuff', 1], ['atk', 7], ['atk', 9]];
    extra.intentIdx = 1;
    combat.foes = [combat.foes[0], combat.foes[1], extra];
    combat.foes[0].name = 'Orchid Mantis';
    combat.foes[0].body = 'mantis';
    combat.foes[1].name = 'Thrip Dancer';
    combat.foes[1].body = 'thrip';
    combat.turn = 4;
    combat.season = 1;
    combat.energy = 2;
    combat.block = 11;
    combat.str = 2;
    combat.thorns = 2;
    combat.beds = [
      { species: 'sunflower', stage: 4 },
      { species: 'rose', stage: 3 },
      { species: 'bluebell', stage: 2 },
    ];
    combat.hand = [
      { id: 'seed-orchid', up: false }, { id: 'pruning-shears', up: true },
      { id: 'bee-sting-volley', up: false }, { id: 'seed-lavender', up: false },
      { id: 'sickle-arc', up: false }, { id: 'compost-tea', up: false },
    ];
    combat.selected = 2;
    combat.banner = '✿ Sunflower in full BLOOM — harvest it! Bees sting 5!';
    combat.drawPile = run.deck.slice(0, 7);
    combat.discard = run.deck.slice(7, 12);
    combat.foes[0].hp = Math.round(combat.foes[0].maxHp * 0.62);
    combat.foes[0].poison = 4;
    combat.foes[0].vuln = 1;
    if (combat.foes[1]) combat.foes[1].hp = Math.round(combat.foes[1].maxHp * 0.8);
    run.combat = combat;
    run.log = [
      'Orchid Mantis + Thrip Dancer block the Orchid Wing!',
      'Planted sunflower — stage: seed.',
      'Season turns to Summer: +1 Strength.',
      'sunflower grows to BLOOM.',
      'Bee sting hits Orchid Mantis for 5.',
      'Played Bee-Sting Volley.',
      'rose grows to bud.',
      'Wren gains 11 Block.',
    ];
    run.screen = 'combat';
  } else if (name === 'map') {
    run.roomId = 7;
    run.rooms.forEach((r, i) => { r.done = i < 7; });
    run.companion = 'bram'; run.mood = 'start';
    run.screen = 'map';
  } else if (name === 'draft') {
    run.roomId = 4;
    run.rooms.forEach((r, i) => { r.done = i < 4; });
    run.reward = { cards: ['seed-orchid', 'grand-bloom', 'bee-sting-volley'], gold: 68 };
    run.shop = makeShop(run, rng);
    run.screen = 'draft';
  } else if (name === 'results') {
    run.roomId = 17;
    run.rooms.forEach((r) => { r.done = true; });
    run.hp = 41;
    run.stats = {
      ...run.stats, blooms: 21, bees: 47, kills: 31, wings: 3, maxGold: 340,
      seasons: 31, cardsPlayed: 118, damageDealt: 1240, goldEarned: 720,
      scoreByWing: [880, 940, 1010], grade: 'S', won: true, flawless: 2,
      tripleHarvest: 1, deckSize: run.deck.length, relics: run.relics.length,
    };
    run.screen = 'results';
  }
  return run;
}
export function draftPreview(run, rng) {
  return draftChoices(run, rng, 'battle');
}
