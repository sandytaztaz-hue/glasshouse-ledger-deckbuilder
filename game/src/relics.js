// 14 relic tools Wren can carry, plus single-use potions from Miss Quill.
const R = (id, name, icon, text, price) => ({ id, name, icon, text, price });

export const RELICS = [
  R('brass-watering-can', 'Brass Watering Can', 'can', 'Beds grow +1 stage when planted.', 150),
  R('beekeepers-veil', "Beekeeper's Veil", 'veil', 'Bees sting for +2 damage.', 140),
  R('ledger-of-seasons', 'Ledger of Seasons', 'book', 'Season bonuses are doubled.', 180),
  R('terracotta-heart', 'Terracotta Heart', 'heart', '+12 max HP. Heal 12 now.', 130),
  R('quills-abacus', "Quill's Abacus", 'abacus', 'Shops charge 20% less.', 120),
  R('old-brams-shovel', "Old Bram's Shovel", 'shovel', 'Start combat with 8 Block.', 110),
  R('sun-catcher', 'Sun Catcher', 'sun', 'First card each combat costs 0.', 160),
  R('pollen-pouch', 'Pollen Pouch', 'pouch', 'Chaining 2 flowers summons a bee.', 125),
  R('frostproof-gloves', 'Frostproof Gloves', 'gloves', 'Winter never chills your draw.', 115),
  R('golden-trowel', 'Golden Trowel', 'trowel', '+15 gold after every battle.', 135),
  R('rain-gauge', 'Rain Gauge', 'gauge', 'Draw +1 on the first turn.', 120),
  R('compost-crown', 'Compost Crown', 'crown', 'Harvesting heals 3 HP.', 145),
  R('glass-prism', 'Glass Prism', 'prism', '+1 Energy on turn 1 of combat.', 155),
  R('tamsins-hive', "Tamsin's Hive", 'hive', 'A bee stings a foe each turn.', 165),
];
export const RELIC_BY_ID = Object.fromEntries(RELICS.map((r) => [r.id, r]));

// Single-use brews, bought from Miss Quill or found in the seed vault.
export const POTIONS = [
  { id: 'growth-tonic', name: 'Growth Tonic', text: 'All beds grow 2 stages.', price: 40 },
  { id: 'bee-bottle', name: 'Bottled Bees', text: 'Summon 4 bees.', price: 45 },
  { id: 'sun-draught', name: 'Sun Draught', text: 'Gain 2 Energy, draw 2.', price: 50 },
  { id: 'bark-brew', name: 'Bark Brew', text: 'Gain 18 Block.', price: 35 },
];
export const POTION_BY_ID = Object.fromEntries(POTIONS.map((p) => [p.id, p]));
