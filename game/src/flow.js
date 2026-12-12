// Run flow: entering rooms, rewards, shop stock, events and wing scoring.
import { CARDS } from './cards.js';
import { RELICS, POTIONS } from './relics.js';
import { EVENTS } from './companions.js';
import { gradeFor } from './feats.js';
import { startCombat, log } from './combat.js';
import { syncStats, totalScore } from './state.js';

export function enterRoom(run, rng, roomId) {
  const room = run.rooms[roomId];
  run.roomId = roomId;
  run.companion = ['bram', 'tamsin', 'frost'][room.wing];
  if (room.kind === 'battle' || room.kind === 'elite' || room.kind === 'boss') {
    run.mood = room.kind === 'boss' ? 'boss' : 'battle';
    run.combat = startCombat(run, rng, room.kind, room.wing);
    run.screen = 'combat';
  } else if (room.kind === 'shop') {
    run.companion = 'quill'; run.mood = 'shop';
    run.shop = makeShop(run, rng);
    run.screen = 'shop';
  } else if (room.kind === 'rest') {
    run.companion = 'bram'; run.mood = 'rest';
    run.screen = 'rest';
  } else if (room.kind === 'event') {
    run.event = rng.pick(EVENTS);
    run.companion = run.event.who; run.mood = 'start';
    run.screen = 'event';
  } else if (room.kind === 'treasure') {
    const unowned = RELICS.filter((r) => !run.relics.includes(r.id));
    run.reward = { relic: rng.pick(unowned.length ? unowned : RELICS).id, gold: rng.int(35, 70) };
    run.screen = 'treasure';
  }
}
export function makeShop(run, rng) {
  const unowned = RELICS.filter((r) => !run.relics.includes(r.id));
  return {
    cards: rng.shuffle(CARDS).slice(0, 3).map((c) => c.id),
    relics: rng.shuffle(unowned.length ? unowned : RELICS).slice(0, 2).map((r) => r.id),
    potions: [rng.pick(POTIONS).id],
    soldCards: [], soldRelics: [], soldPotions: [],
  };
}
export function draftChoices(run, rng, kind) {
  const pool = CARDS.filter((c) => kind === 'elite' || kind === 'boss'
    ? c.rarity !== 'common' : true);
  return rng.shuffle(pool).slice(0, 3).map((c) => c.id);
}
// Mark a room cleared, bank its wing score, return to the trellis map.
export function finishRoom(run, rng) {
  const room = run.rooms[run.roomId];
  if (room && !room.done) {
    room.done = true;
    const base = { battle: 120, elite: 220, boss: 420, event: 60, shop: 40, rest: 50, treasure: 90 }[room.kind] || 60;
    run.stats.scoreByWing[room.wing] += base + Math.round(run.hp / 2);
    if (room.kind === 'boss') {
      run.stats.wings = Math.max(run.stats.wings, room.wing + 1);
      log(run, `${['Fern', 'Orchid', 'Frost'][room.wing]} Wing re-blooms!`);
    }
  }
  syncStats(run);
  if (run.stats.wings >= 3) { endRun(run, true); return; }
  run.screen = 'map';
  run.mood = 'start';
}
export function endRun(run, won) {
  run.stats.won = won;
  run.stats.grade = gradeFor(totalScore(run), won);
  run.screen = 'results';
  run.mood = won ? 'win' : 'boss';
}
export function applyEventFx(run, rng, fx) {
  const notes = [];
  if (fx.heal) { run.hp = Math.min(run.maxHp, run.hp + fx.heal); notes.push(`healed ${fx.heal}`); }
  if (fx.gold) { run.gold = Math.max(0, run.gold + fx.gold); notes.push(`${fx.gold > 0 ? '+' : ''}${fx.gold} gold`); }
  if (fx.prune && run.deck.length > 5) { run.deck.splice(0, 1); notes.push('pruned a card'); }
  if (fx.card) { run.deck.push({ id: fx.card, up: false }); notes.push('gained a card'); }
  if (fx.rareCard) {
    const rare = CARDS.filter((c) => c.rarity === 'rare');
    run.deck.push({ id: rng.pick(rare).id, up: false });
    notes.push('gained a rare card');
  }
  if (fx.upgrade) {
    const target = run.deck.find((e) => !e.up);
    if (target) { target.up = true; notes.push('upgraded a card'); }
  }
  if (fx.brave) { run.brave = true; notes.push('+1 Energy next fight'); }
  syncStats(run);
  return notes.join(', ') || 'nothing changes';
}
export function gainRelic(run, relicId) {
  if (!run.relics.includes(relicId)) run.relics.push(relicId);
  if (relicId === 'terracotta-heart') { run.maxHp += 12; run.hp = Math.min(run.maxHp, run.hp + 12); }
  syncStats(run);
}
