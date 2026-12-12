// The 42 seed cards of the Glasshouse Ledger.
// kind: strike | guard | seed | trick | bloom
// fx keys read by combat.js: dmg, all, block, draw, heal, gold, poison, weak,
// vuln, str, energy, bee, thorns, plant (species), chill, exhaust
const C = (id, name, cost, kind, rarity, text, fx, hue) =>
  ({ id, name, cost, kind, rarity, text, fx, hue });

export const CARDS = [
  C('trowel-swipe', 'Trowel Swipe', 1, 'strike', 'common', 'Deal 7 damage.', { dmg: 7 }, 28),
  C('pruning-shears', 'Pruning Shears', 1, 'strike', 'common', 'Deal 5 damage twice.', { dmg: 5, hits: 2 }, 350),
  C('watering-arc', 'Watering Arc', 1, 'strike', 'common', 'Deal 4 to ALL foes. Gain 3 Block.', { all: 4, block: 3 }, 200),
  C('clay-pot-toss', 'Clay Pot Toss', 2, 'strike', 'common', 'Deal 13 damage.', { dmg: 13 }, 18),
  C('thorn-whip', 'Thorn Whip', 1, 'strike', 'common', 'Deal 6. Apply 2 Poison.', { dmg: 6, poison: 2 }, 130),
  C('rake-sweep', 'Rake Sweep', 2, 'strike', 'uncommon', 'Deal 9 to ALL foes.', { all: 9 }, 45),
  C('glass-shard', 'Glass Shard', 0, 'strike', 'uncommon', 'Deal 4. Draw 1.', { dmg: 4, draw: 1 }, 185),
  C('sickle-arc', 'Sickle Arc', 2, 'strike', 'uncommon', 'Deal 11. Apply 1 Vulnerable.', { dmg: 11, vuln: 1 }, 55),
  C('hedge-slam', 'Hedge Slam', 3, 'strike', 'rare', 'Deal 24 damage.', { dmg: 24 }, 110),
  C('frost-prune', 'Frost Prune', 1, 'strike', 'uncommon', 'Deal 8. Chill foe (intent -3).', { dmg: 8, chill: 3 }, 205),
  C('bee-sting-volley', 'Bee-Sting Volley', 1, 'strike', 'uncommon', 'Summon 3 bees to sting.', { bee: 3 }, 48),
  C('sunbeam-lance', 'Sunbeam Lance', 2, 'strike', 'rare', 'Deal 16. Gain 1 Energy.', { dmg: 16, energy: 1 }, 42),
  C('apron-guard', 'Apron Guard', 1, 'guard', 'common', 'Gain 8 Block.', { block: 8 }, 150),
  C('terracotta-wall', 'Terracotta Wall', 2, 'guard', 'common', 'Gain 15 Block.', { block: 15 }, 16),
  C('fern-screen', 'Fern Screen', 1, 'guard', 'common', 'Gain 6 Block, 2 Thorns.', { block: 6, thorns: 2 }, 140),
  C('misting-veil', 'Misting Veil', 1, 'guard', 'uncommon', 'Gain 7 Block. Draw 1.', { block: 7, draw: 1 }, 190),
  C('rooted-stance', 'Rooted Stance', 2, 'guard', 'uncommon', 'Gain 12 Block, 1 Strength.', { block: 12, str: 1 }, 95),
  C('glass-dome', 'Glass Dome', 3, 'guard', 'rare', 'Gain 26 Block.', { block: 26 }, 175),
  C('seed-sunflower', 'Sunflower Seed', 1, 'seed', 'common', 'Plant: bloom bursts 14 damage.', { plant: 'sunflower' }, 46),
  C('seed-rose', 'Rose Seed', 1, 'seed', 'common', 'Plant: bloom deals 8 + 4 Poison.', { plant: 'rose' }, 340),
  C('seed-lavender', 'Lavender Seed', 1, 'seed', 'common', 'Plant: bloom grants 12 Block.', { plant: 'lavender' }, 265),
  C('seed-mint', 'Mint Seed', 0, 'seed', 'common', 'Plant: bloom draws 3 cards.', { plant: 'mint' }, 155),
  C('seed-pumpkin', 'Pumpkin Seed', 2, 'seed', 'uncommon', 'Plant: bloom deals 10 to ALL.', { plant: 'pumpkin' }, 26),
  C('seed-orchid', 'Orchid Seed', 2, 'seed', 'rare', 'Plant: bloom grants 40 gold, heal 6.', { plant: 'orchid' }, 315),
  C('seed-frostlily', 'Frost Lily Seed', 1, 'seed', 'uncommon', 'Plant: bloom chills ALL intents -4.', { plant: 'frostlily' }, 210),
  C('seed-foxglove', 'Foxglove Seed', 1, 'seed', 'uncommon', 'Plant: bloom applies 6 Poison to ALL.', { plant: 'foxglove' }, 285),
  C('seed-clover', 'Clover Seed', 0, 'seed', 'common', 'Plant: bloom grants 2 Energy.', { plant: 'clover' }, 125),
  C('seed-tomato', 'Tomato Seed', 1, 'seed', 'common', 'Plant: bloom heals 9.', { plant: 'tomato' }, 4),
  C('seed-venus', 'Venus Trap Seed', 2, 'seed', 'rare', 'Plant: bloom devours for 22 damage.', { plant: 'venus' }, 330),
  C('seed-bluebell', 'Bluebell Seed', 1, 'seed', 'uncommon', 'Plant: bloom summons 5 bees.', { plant: 'bluebell' }, 230),
  C('compost-tea', 'Compost Tea', 1, 'trick', 'common', 'Heal 6. Draw 1.', { heal: 6, draw: 1 }, 80),
  C('seed-ledger', 'Seed Ledger', 1, 'trick', 'common', 'Draw 3 cards.', { draw: 3 }, 36),
  C('pollinator-call', 'Pollinator Call', 1, 'trick', 'uncommon', 'Summon 2 bees. Draw 1.', { bee: 2, draw: 1 }, 50),
  C('golden-hour', 'Golden Hour', 2, 'trick', 'uncommon', 'Gain 2 Strength, 8 Block.', { str: 2, block: 8 }, 40),
  C('rain-barrel', 'Rain Barrel', 0, 'trick', 'common', 'Gain 1 Energy.', { energy: 1 }, 195),
  C('market-day', 'Market Day', 1, 'trick', 'uncommon', 'Gain 25 gold. Draw 1.', { gold: 25, draw: 1 }, 44),
  C('weakening-spray', 'Weakening Spray', 1, 'trick', 'common', 'Apply 2 Weak to ALL.', { weakAll: 2 }, 160),
  C('exposed-roots', 'Exposed Roots', 1, 'trick', 'common', 'Apply 2 Vulnerable.', { vuln: 2 }, 30),
  C('beekeepers-hum', "Beekeeper's Hum", 2, 'trick', 'rare', 'Summon 4 bees. Heal 5.', { bee: 4, heal: 5 }, 52),
  C('season-turn', 'Turn the Season', 1, 'trick', 'rare', 'Advance season. Draw 2, gain 1 Energy.', { season: 1, draw: 2, energy: 1 }, 275),
  C('grand-bloom', 'Grand Bloom', 3, 'bloom', 'rare', 'Harvest ALL beds at once, doubled.', { harvestAll: 2 }, 320),
  C('second-spring', 'Second Spring', 2, 'bloom', 'rare', 'All beds grow 2 stages. Draw 2.', { growAll: 2, draw: 2 }, 120),
];

export const CARD_BY_ID = Object.fromEntries(CARDS.map((c) => [c.id, c]));

// What a harvested bloom does, by species planted in the bed.
export const BLOOMS = {
  sunflower: { label: 'Sunflower Burst', fx: { dmg: 14 } },
  rose: { label: 'Rose Thorns', fx: { dmg: 8, poison: 4 } },
  lavender: { label: 'Lavender Calm', fx: { block: 12 } },
  mint: { label: 'Mint Freshness', fx: { draw: 3 } },
  pumpkin: { label: 'Pumpkin Smash', fx: { all: 10 } },
  orchid: { label: 'Orchid Sale', fx: { gold: 40, heal: 6 } },
  frostlily: { label: 'Frost Lily Chill', fx: { chillAll: 4 } },
  foxglove: { label: 'Foxglove Venom', fx: { poisonAll: 6 } },
  clover: { label: 'Clover Luck', fx: { energy: 2 } },
  tomato: { label: 'Tomato Harvest', fx: { heal: 9 } },
  venus: { label: 'Venus Devour', fx: { dmg: 22 } },
  bluebell: { label: 'Bluebell Chime', fx: { bee: 5 } },
};

// Wren's opening 12-card deck: strikes, guards and three starter seeds.
export const STARTER_DECK = [
  'trowel-swipe', 'trowel-swipe', 'trowel-swipe', 'pruning-shears',
  'apron-guard', 'apron-guard', 'apron-guard', 'fern-screen',
  'seed-sunflower', 'seed-lavender', 'seed-mint', 'watering-arc',
];

// Upgraded (+) versions scale the numbers in fx by this rule.
export function upgradedFx(card) {
  const fx = { ...card.fx };
  for (const k of ['dmg', 'all', 'block', 'heal', 'poison', 'gold']) {
    if (fx[k]) fx[k] = Math.round(fx[k] * 1.5);
  }
  if (fx.draw) fx.draw += 1;
  if (fx.bee) fx.bee += 1;
  return fx;
}
export function cardCost(card, upgraded) {
  return upgraded && card.cost >= 2 ? card.cost - 1 : card.cost;
}
export function rarityPrice(card) {
  return { common: 45, uncommon: 75, rare: 130 }[card.rarity];
}
