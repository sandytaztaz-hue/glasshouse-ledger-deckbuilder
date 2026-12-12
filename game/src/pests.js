// 12 pest kinds haunting the wings, plus the 3 wing bosses.
// intent patterns cycle: atk N, block N, buff, debuff, summon, charge.
const P = (id, name, hp, wing, body, pattern, flavor) =>
  ({ id, name, hp, wing, body, pattern, flavor });

export const PESTS = [
  P('aphid-swarm', 'Aphid Swarm', 26, 0, 'aphid', [['atk', 6], ['atk', 8], ['buff', 1]], 'A green tide with tiny appetites.'),
  P('snail-knight', 'Snail Knight', 38, 0, 'snail', [['block', 10], ['atk', 9], ['atk', 7]], 'Sir Slow carries a shell of honor.'),
  P('mildew-sprite', 'Mildew Sprite', 30, 0, 'sprite', [['debuff', 1], ['atk', 7], ['atk', 10]], 'It giggles in damp corners.'),
  P('cutworm', 'Cutworm', 34, 0, 'worm', [['atk', 10], ['atk', 6], ['block', 8]], 'Snips seedlings at the ankle.'),
  P('thrip-dancer', 'Thrip Dancer', 28, 1, 'thrip', [['atk', 5], ['atk', 5], ['buff', 2]], 'Too fast for the watering can.'),
  P('scale-baron', 'Scale Baron', 48, 1, 'scale', [['block', 14], ['atk', 12], ['atk', 9]], 'Armored, titled, utterly smug.'),
  P('orchid-mantis', 'Orchid Mantis', 42, 1, 'mantis', [['charge', 0], ['atk', 18], ['atk', 8]], 'A flower that hunts gardeners.'),
  P('fungus-gnat', 'Fungus Gnat Cloud', 32, 1, 'gnat', [['atk', 7], ['debuff', 1], ['atk', 9]], 'A hundred wings, one grudge.'),
  P('frost-mite', 'Frost Mite', 36, 2, 'mite', [['atk', 9], ['debuff', 1], ['atk', 12]], 'It wears winter like a coat.'),
  P('ice-weevil', 'Ice Weevil', 52, 2, 'weevil', [['block', 12], ['atk', 14], ['atk', 10]], 'Bores through frozen stems.'),
  P('hoarfrost-owl', 'Hoarfrost Owl', 46, 2, 'owl', [['atk', 11], ['charge', 0], ['atk', 20]], 'It watches from the rafters.'),
  P('glass-spider', 'Glass Spider', 40, 2, 'spider', [['debuff', 1], ['atk', 13], ['block', 10]], 'Spins webs between the panes.'),
];

export const BOSSES = [
  P('mother-mildew', 'Mother Mildew', 110, 0, 'mother', [['atk', 12], ['summon', 1], ['debuff', 1], ['atk', 16]], 'She tucks the Fern Wing in damp.'),
  P('locust-cantor', 'The Locust Cantor', 135, 1, 'locust', [['buff', 2], ['atk', 15], ['atk', 10], ['summon', 1]], 'His hymn strips orchids bare.'),
  P('king-frost', 'King Frost-in-Glass', 170, 2, 'king', [['atk', 16], ['debuff', 1], ['charge', 0], ['atk', 26], ['block', 18]], 'He would seal spring forever.'),
];

// Elite rooms draw their champion from these four named terrors.
export const ELITES = ['orchid-mantis', 'scale-baron', 'hoarfrost-owl', 'glass-spider'];
export const PEST_BY_ID = Object.fromEntries(
  [...PESTS, ...BOSSES].map((p) => [p.id, p]),
);
export function intentLabel(intent, chill = 0) {
  const [kind, n] = intent;
  const shown = Math.max(0, n - (kind === 'atk' ? chill : 0));
  return {
    atk: `Attack ${shown}`, block: `Guard ${n}`, buff: `Grow +${n} Str`,
    debuff: 'Weaken you', summon: 'Call kin', charge: 'Charging…',
  }[kind];
}
