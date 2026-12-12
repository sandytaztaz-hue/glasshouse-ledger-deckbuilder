// Combat engine: PLANT -> GROW -> BLOOM beds, the turning Season Wheel,
// pollinator bees, statuses and enemy intents.
import { CARD_BY_ID, BLOOMS, upgradedFx, cardCost } from './cards.js';
import { PEST_BY_ID, PESTS, ELITES } from './pests.js';
import { WINGS } from './trellis-map.js';

export const SEASONS = [
  { name: 'Spring', icon: '❀', text: '+1 card drawn', hue: 130 },
  { name: 'Summer', icon: '☀', text: '+1 Strength', hue: 45 },
  { name: 'Autumn', icon: '❧', text: '+6 Block, +8 gold', hue: 25 },
  { name: 'Winter', icon: '❄', text: 'Foe intents chilled -3', hue: 205 },
];
export const STAGES = ['empty soil', 'seed', 'sprout', 'bud', 'BLOOM'];

function makeFoe(id, rng, wing) {
  const base = PEST_BY_ID[id];
  const hp = Math.round(base.hp * (1 + wing * 0.12) * rng.next() * 0.15 + base.hp * 0.92);
  return {
    id, name: base.name, body: base.body, flavor: base.flavor,
    hp, maxHp: hp, block: 0, poison: 0, weak: 0, vuln: 0, str: 0,
    chill: 0, intentIdx: rng.int(0, base.pattern.length - 1),
    pattern: base.pattern, boss: base.hp >= 110,
  };
}
export function startCombat(run, rng, kind, wing) {
  let foes;
  if (kind === 'boss') {
    foes = [makeFoe(WINGS[wing].boss, rng, wing)];
    if (wing > 0) foes.push(makeFoe(rng.pick(PESTS.filter((p) => p.wing === wing)).id, rng, wing));
  } else if (kind === 'elite') {
    foes = [makeFoe(rng.pick(ELITES), rng, wing), makeFoe(rng.pick(PESTS.filter((p) => p.wing === wing)).id, rng, wing)];
  } else {
    const pool = PESTS.filter((p) => p.wing === wing);
    const n = wing === 2 ? 3 : rng.int(2, 3);
    foes = Array.from({ length: n }, () => makeFoe(rng.pick(pool).id, rng, wing));
  }
  const has = (r) => run.relics.includes(r);
  const combat = {
    kind, wing, foes, turn: 1, season: rng.int(0, 3),
    energy: run.energyMax + (has('glass-prism') ? 1 : 0) + (run.brave ? 1 : 0),
    block: has('old-brams-shovel') ? 8 : 0, str: 0, thorns: 0, weak: 0,
    drawPile: rng.shuffle(run.deck.map((c) => ({ ...c }))),
    hand: [], discard: [], exhaust: [],
    beds: [null, null, null].map(() => ({ species: null, stage: 0 })),
    flowersThisTurn: 0, harvestsThisTurn: 0, firstCardFree: has('sun-catcher'),
    selected: -1, banner: '', startHp: run.hp, over: false,
  };
  run.brave = false;
  drawCards(run, combat, 5 + (has('rain-gauge') ? 1 : 0) + (combat.season === 0 ? 1 : 0));
  applySeason(run, combat, true);
  log(run, `${foes.map((f) => f.name).join(' + ')} block the ${WINGS[wing].name}!`);
  return combat;
}
export function log(run, text) {
  run.log.push(text);
  if (run.log.length > 40) run.log.splice(0, run.log.length - 40);
}
export function drawCards(run, combat, n) {
  for (let i = 0; i < n; i++) {
    if (!combat.drawPile.length) {
      if (!combat.discard.length) return;
      combat.drawPile = combat.discard.splice(0).reverse();
      log(run, 'Discard shuffled back into the seed pouch.');
    }
    if (combat.hand.length < 10) combat.hand.push(combat.drawPile.pop());
  }
}
function applySeason(run, combat, silent = false) {
  const dbl = run.relics.includes('ledger-of-seasons') ? 2 : 1;
  const s = combat.season;
  if (s === 1) combat.str += 1 * dbl;
  if (s === 2) { combat.block += 6 * dbl; run.gold += 8 * dbl; run.stats.goldEarned += 8 * dbl; }
  if (s === 3) combat.foes.forEach((f) => { f.chill += 3 * dbl; });
  if (!silent) log(run, `Season turns to ${SEASONS[s].name}: ${SEASONS[s].text}.`);
  run.stats.seasons += silent ? 0 : 1;
}
export function livingFoes(combat) { return combat.foes.filter((f) => f.hp > 0); }
function damageFoe(run, combat, foe, amount, source) {
  if (!foe || foe.hp <= 0) return;
  let dmg = amount;
  if (foe.vuln > 0) dmg = Math.round(dmg * 1.5);
  const blocked = Math.min(foe.block, dmg);
  foe.block -= blocked; dmg -= blocked;
  foe.hp -= dmg;
  run.stats.damageDealt += dmg;
  log(run, `${source} hits ${foe.name} for ${dmg}${blocked ? ` (${blocked} blocked)` : ''}.`);
  if (foe.hp <= 0) { run.stats.kills += 1; log(run, `${foe.name} wilts away!`); }
}
export function summonBees(run, combat, n, rng) {
  const sting = 3 + (run.relics.includes('beekeepers-veil') ? 2 : 0);
  for (let i = 0; i < n; i++) {
    const foes = livingFoes(combat);
    if (!foes.length) break;
    run.stats.bees += 1;
    damageFoe(run, combat, rng.pick(foes), sting, 'Bee sting');
  }
  if (n > 0) combat.banner = `✿ ${n} pollinator${n > 1 ? 's' : ''} sting!`;
}
export function applyFx(run, combat, fx, target, rng, source) {
  const foe = combat.foes[target] && combat.foes[target].hp > 0
    ? combat.foes[target] : livingFoes(combat)[0];
  if (fx.dmg) for (let h = 0; h < (fx.hits || 1); h++) damageFoe(run, combat, foe, fx.dmg + combat.str, source);
  if (fx.all) livingFoes(combat).forEach((f) => damageFoe(run, combat, f, fx.all + combat.str, source));
  if (fx.block) { combat.block += fx.block; log(run, `Wren gains ${fx.block} Block.`); }
  if (fx.draw) drawCards(run, combat, fx.draw);
  if (fx.heal) { run.hp = Math.min(run.maxHp, run.hp + fx.heal); log(run, `Wren heals ${fx.heal}.`); }
  if (fx.gold) { run.gold += fx.gold; run.stats.goldEarned += fx.gold; log(run, `+${fx.gold} gold.`); }
  if (fx.poison && foe) foe.poison += fx.poison;
  if (fx.poisonAll) livingFoes(combat).forEach((f) => { f.poison += fx.poisonAll; });
  if (fx.weak && foe) foe.weak += fx.weak;
  if (fx.weakAll) livingFoes(combat).forEach((f) => { f.weak += fx.weakAll; });
  if (fx.vuln && foe) foe.vuln += fx.vuln;
  if (fx.str) combat.str += fx.str;
  if (fx.energy) combat.energy += fx.energy;
  if (fx.thorns) combat.thorns += fx.thorns;
  if (fx.chill && foe) foe.chill += fx.chill;
  if (fx.chillAll) livingFoes(combat).forEach((f) => { f.chill += fx.chillAll; });
  if (fx.bee) summonBees(run, combat, fx.bee, rng);
  if (fx.season) { combat.season = (combat.season + fx.season) % 4; applySeason(run, combat); }
  if (fx.growAll) combat.beds.forEach((b) => { if (b.species) b.stage = Math.min(4, b.stage + fx.growAll); });
  if (fx.harvestAll) harvestAll(run, combat, target, rng, fx.harvestAll);
}
export function plantSeed(run, combat, species) {
  const bed = combat.beds.find((b) => !b.species);
  if (!bed) { log(run, 'All three soil beds are full!'); return false; }
  bed.species = species;
  bed.stage = run.relics.includes('brass-watering-can') ? 2 : 1;
  log(run, `Planted ${species} — stage: ${STAGES[bed.stage]}.`);
  return true;
}
export function harvestBed(run, combat, idx, target, rng, mult = 1) {
  const bed = combat.beds[idx];
  if (!bed.species || bed.stage < 4) return false;
  const bloom = BLOOMS[bed.species];
  const fx = { ...bloom.fx };
  for (const k of Object.keys(fx)) if (typeof fx[k] === 'number') fx[k] *= mult;
  combat.banner = `✿ ${bloom.label}!`;
  log(run, `Harvested ${bloom.label}!`);
  bed.species = null; bed.stage = 0;
  run.stats.blooms += 1;
  combat.harvestsThisTurn += 1;
  if (combat.harvestsThisTurn >= 3) run.stats.tripleHarvest += 1;
  if (run.relics.includes('compost-crown')) run.hp = Math.min(run.maxHp, run.hp + 3);
  applyFx(run, combat, fx, target, rng, bloom.label);
  return true;
}
function harvestAll(run, combat, target, rng, mult) {
  combat.beds.forEach((b, i) => { if (b.species && b.stage >= 4) harvestBed(run, combat, i, target, rng, mult); });
}
export function playCard(run, combat, handIdx, target, rng) {
  const entry = combat.hand[handIdx];
  if (!entry) return 'No card there.';
  const card = CARD_BY_ID[entry.id];
  let cost = cardCost(card, entry.up);
  if (combat.firstCardFree) cost = 0;
  if (cost > combat.energy) return 'Not enough energy.';
  combat.energy -= cost;
  combat.firstCardFree = false;
  combat.hand.splice(handIdx, 1);
  combat.discard.push(entry);
  combat.selected = -1;
  run.stats.cardsPlayed += 1;
  const fx = entry.up ? upgradedFx(card) : card.fx;
  if (card.kind === 'seed') {
    if (!plantSeed(run, combat, fx.plant)) { combat.hand.push(entry); combat.discard.pop(); combat.energy += cost; return 'Beds full.'; }
    combat.flowersThisTurn += 1;
    if (combat.flowersThisTurn >= 2 && run.relics.includes('pollen-pouch')) summonBees(run, combat, 1, rng);
    if (combat.flowersThisTurn >= 3) { summonBees(run, combat, 2, rng); combat.banner = '✿ Flower chain — bees arrive!'; }
  } else {
    applyFx(run, combat, fx, target, rng, card.name);
  }
  log(run, `Played ${card.name}${entry.up ? '+' : ''}.`);
  return '';
}
export function endTurn(run, combat, rng) {
  // Poison ticks, then foes act on their intents.
  for (const foe of livingFoes(combat)) {
    if (foe.poison > 0) { damageFoe(run, combat, foe, foe.poison, 'Poison'); foe.poison -= 1; }
  }
  for (const foe of livingFoes(combat)) {
    const [kind, n] = foe.pattern[foe.intentIdx % foe.pattern.length];
    foe.intentIdx += 1;
    if (kind === 'atk') {
      let dmg = Math.max(0, n + foe.str - foe.chill);
      if (foe.weak > 0) dmg = Math.round(dmg * 0.75);
      const blocked = Math.min(combat.block, dmg);
      combat.block -= blocked;
      run.hp -= (dmg - blocked);
      log(run, `${foe.name} attacks for ${dmg - blocked}${blocked ? ` (${blocked} blocked)` : ''}.`);
      if (combat.thorns > 0) damageFoe(run, combat, foe, combat.thorns, 'Thorns');
    } else if (kind === 'block') { foe.block += n; log(run, `${foe.name} guards +${n}.`); }
    else if (kind === 'buff') { foe.str += n; log(run, `${foe.name} grows +${n} Strength.`); }
    else if (kind === 'debuff') { combat.weak += 1; log(run, `${foe.name} weakens Wren.`); }
    else if (kind === 'summon' && combat.foes.length < 4) {
      const pool = PESTS.filter((p) => p.wing === combat.wing);
      combat.foes.push(makeFoe(rng.pick(pool).id, rng, combat.wing));
      log(run, `${foe.name} calls kin to the fight!`);
    } else if (kind === 'charge') log(run, `${foe.name} is charging a big strike…`);
    foe.chill = 0;
    if (foe.weak > 0) foe.weak -= 1;
    if (foe.vuln > 0) foe.vuln -= 1;
  }
  if (run.hp <= 0) { combat.over = true; return 'lost'; }
  if (!livingFoes(combat).length) { combat.over = true; return 'won'; }
  // New turn: beds grow, season turns, hand refills.
  combat.discard.push(...combat.hand.splice(0));
  combat.turn += 1;
  run.stats.turns += 1;
  combat.energy = run.energyMax;
  combat.block = 0;
  combat.flowersThisTurn = 0;
  combat.harvestsThisTurn = 0;
  combat.beds.forEach((b) => {
    if (b.species && b.stage < 4) { b.stage += 1; log(run, `${b.species} grows to ${STAGES[b.stage]}.`); }
  });
  combat.season = (combat.season + 1) % 4;
  applySeason(run, combat);
  if (run.relics.includes('tamsins-hive')) summonBees(run, combat, 1, rng);
  const drawN = 5 + (combat.season === 0 ? 1 : 0);
  drawCards(run, combat, drawN);
  combat.banner = `${SEASONS[combat.season].icon} ${SEASONS[combat.season].name} — ${SEASONS[combat.season].text}`;
  return '';
}
export function checkVictory(run, combat) {
  if (livingFoes(combat).length === 0 && !combat.over) { combat.over = true; return 'won'; }
  if (run.hp <= 0) { combat.over = true; return 'lost'; }
  return '';
}
