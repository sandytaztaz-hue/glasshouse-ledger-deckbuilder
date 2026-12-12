// 16 feats recorded in the Ledger; checked against run stats at results.
const F = (id, name, text, check) => ({ id, name, text, check });

export const FEATS = [
  F('first-bloom', 'First Bloom', 'Harvest a bloom.', (s) => s.blooms >= 1),
  F('bloom-dozen', 'Dozen Blooms', 'Harvest 12 blooms in a run.', (s) => s.blooms >= 12),
  F('bee-friend', "Bee's Friend", 'Summon 20 bees.', (s) => s.bees >= 20),
  F('hive-mind', 'Hive Mind', 'Summon 50 bees.', (s) => s.bees >= 50),
  F('pest-control', 'Pest Control', 'Defeat 15 pests.', (s) => s.kills >= 15),
  F('exterminator', 'Exterminator', 'Defeat 30 pests.', (s) => s.kills >= 30),
  F('fern-keeper', 'Fern Keeper', 'Clear the Fern Wing.', (s) => s.wings >= 1),
  F('orchid-keeper', 'Orchid Keeper', 'Clear the Orchid Wing.', (s) => s.wings >= 2),
  F('spring-bringer', 'Spring Bringer', 'Defeat King Frost-in-Glass.', (s) => s.wings >= 3),
  F('rich-gardener', 'Rich Gardener', 'Hold 300 gold at once.', (s) => s.maxGold >= 300),
  F('untouchable', 'Untouchable', 'Win a fight at full HP.', (s) => s.flawless >= 1),
  F('seasoned', 'Seasoned', 'Turn the season wheel 24 times.', (s) => s.seasons >= 24),
  F('big-deck', 'Well-Stocked Ledger', 'Grow the deck to 20 cards.', (s) => s.deckSize >= 20),
  F('relic-hunter', 'Relic Hunter', 'Carry 5 relic tools.', (s) => s.relics >= 5),
  F('grand-harvest', 'Grand Harvest', 'Harvest 3 beds in one turn.', (s) => s.tripleHarvest >= 1),
  F('frosts-respect', "Frost's Respect", 'Finish with grade A or better.', (s) => ['S', 'A'].includes(s.grade)),
];
export function earnedFeats(stats) {
  return FEATS.filter((f) => { try { return f.check(stats); } catch { return false; } });
}
// Professor Frost's final grade, from the run's total score.
export function gradeFor(score, won) {
  if (!won) return score > 900 ? 'C' : score > 500 ? 'D' : 'F';
  return score >= 2400 ? 'S' : score >= 1900 ? 'A' : score >= 1400 ? 'B' : 'C';
}
