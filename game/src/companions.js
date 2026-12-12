// Named companions of the glasshouse, their moods and event dialog.
export const COMPANIONS = {
  bram: {
    name: 'Old Bram', role: 'Compost Keeper', hue: 95,
    lines: {
      start: 'Mind the beds, Wren. Frost is patient, but so are seeds.',
      battle: 'Compost remembers every leaf. So do I.',
      shop: 'Quill overcharges. I taught her that, mind.',
      rest: 'Sit. Tea first, heroics after.',
      boss: 'That one has eaten three of my best hats.',
      win: 'Ha! The glass sings again. I can hear it in my knees.',
    },
  },
  quill: {
    name: 'Miss Quill', role: 'Seed Merchant', hue: 320,
    lines: {
      start: 'Every seed a promise, every promise priced fairly. Mostly.',
      battle: 'Do try not to bleed on the merchandise.',
      shop: 'Welcome, welcome! Rare seeds, honest prices, no refunds.',
      rest: 'Even ledgers rest. Especially ledgers.',
      boss: 'That pest owes me money. Collect, would you?',
      win: 'Splendid! Spring is good for business.',
    },
  },
  tamsin: {
    name: 'Tamsin', role: 'Beekeeper', hue: 45,
    lines: {
      start: 'The hives hum lower when frost nears. Listen.',
      battle: 'Chain your flowers and my girls will join in.',
      shop: 'Honey for the road? The bees insist.',
      rest: 'The bees rest in winter. You should too.',
      boss: 'The hive is angry. That is a good sign.',
      win: 'Hear that hum? That is spring, arriving.',
    },
  },
  frost: {
    name: 'Professor Frost', role: 'Hidden Critic', hue: 205,
    lines: {
      start: 'I grade blooms, not intentions. Impress me.',
      battle: 'Adequate. Perhaps. Continue.',
      shop: 'Commerce. How… seasonal of you.',
      rest: 'Resting already? Noted in the ledger.',
      boss: 'My namesake awaits. Do not embarrass the family.',
      win: '…Remarkable. The ledger records a bloom for the ages.',
    },
  },
};

// Six companion events; each offers three choices with real trade-offs.
export const EVENTS = [
  {
    id: 'compost-shrine', who: 'bram', title: "Bram's Compost Shrine",
    text: 'Old Bram stirs a steaming heap. "Feed it a card, it feeds you back. House rules."',
    choices: [
      { label: 'Offer a card (prune 1, heal 14)', fx: { prune: 1, heal: 14 } },
      { label: 'Take the rich soil (+30 gold)', fx: { gold: 30 } },
      { label: 'Bow and move on', fx: {} },
    ],
  },
  {
    id: 'quill-cart', who: 'quill', title: "Miss Quill's Overstock Cart",
    text: 'Miss Quill waves at a cart of unlabeled packets. "Mystery seeds! No refunds, all adventure."',
    choices: [
      { label: 'Buy a mystery packet (-35 gold, gain rare card)', fx: { gold: -35, rareCard: 1 } },
      { label: 'Haggle (+20 gold from a side bet)', fx: { gold: 20 } },
      { label: 'Decline politely', fx: {} },
    ],
  },
  {
    id: 'tamsin-hive', who: 'tamsin', title: "Tamsin's Restless Hive",
    text: 'The hive hums a warning note. Tamsin offers honey and a choice of blessings.',
    choices: [
      { label: 'Eat honey (heal 12)', fx: { heal: 12 } },
      { label: 'Learn the hum (gain Pollinator Call)', fx: { card: 'pollinator-call' } },
      { label: 'Take wax to sell (+25 gold)', fx: { gold: 25 } },
    ],
  },
  {
    id: 'frost-letter', who: 'frost', title: 'A Letter in Frost',
    text: 'Condensation on a pane spells: "SHOW ME A BLOOM WORTH GRADING." The letters melt.',
    choices: [
      { label: 'Answer boldly (+1 max Energy next fight)', fx: { brave: 1 } },
      { label: 'Study the frost (upgrade a card)', fx: { upgrade: 1 } },
      { label: 'Wipe the pane clean', fx: { heal: 5 } },
    ],
  },
  {
    id: 'rain-cistern', who: 'bram', title: 'The Rain Cistern',
    text: 'Rainwater, mirror-still. Your reflection wears a crown of clover.',
    choices: [
      { label: 'Drink deep (heal 10, gain Clover Seed)', fx: { heal: 10, card: 'seed-clover' } },
      { label: 'Bottle it (+2 potions worth of gold: 40)', fx: { gold: 40 } },
      { label: 'Leave it for the ferns', fx: {} },
    ],
  },
  {
    id: 'orchid-choir', who: 'tamsin', title: 'The Orchid Choir',
    text: 'Orchids hum in harmony. Bees conduct with their wings.',
    choices: [
      { label: 'Sing along (gain Beekeeper\'s Hum)', fx: { card: 'beekeepers-hum' } },
      { label: 'Record the tune (+35 gold)', fx: { gold: 35 } },
      { label: 'Just listen (heal 8)', fx: { heal: 8 } },
    ],
  },
];
