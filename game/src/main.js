// Boot, rendering router, mouse + keyboard input for the Glasshouse Ledger.
import { app, showToast } from './app.js';
import { makeRng, hashSeed } from './rng.js';
import { CARD_BY_ID, rarityPrice } from './cards.js';
import { RELIC_BY_ID, POTION_BY_ID } from './relics.js';
import { newRun, saveRun, loadRun, syncStats } from './state.js';
import { playCard, endTurn, harvestBed, checkVictory, applyFx, log } from './combat.js';
import { enterRoom, finishRoom, endRun, applyEventFx, gainRelic, draftChoices } from './flow.js';
import { nextRooms } from './trellis-map.js';
import { combatScreen } from './screen-combat.js';
import { mapScreen } from './screen-map.js';
import { draftScreen, shopScreen, restScreen, eventScreen, treasureScreen } from './screen-rooms.js';
import { titleScreen, resultsScreen } from './screen-title-results.js';
import { deckOverlayHTML, helpOverlayHTML, toastHTML } from './render-helpers.js';
import { shotState } from './shots.js';
import { sfx, startMusic } from './audio.js';

const root = document.getElementById('app');
function render() {
  const run = app.run;
  let html;
  if (!run || run.screen === 'title') html = titleScreen();
  else if (run.screen === 'map') html = mapScreen(run);
  else if (run.screen === 'combat') html = combatScreen(run);
  else if (run.screen === 'draft') html = draftScreen(run);
  else if (run.screen === 'shop') html = shopScreen(run);
  else if (run.screen === 'rest') html = restScreen(run);
  else if (run.screen === 'event') html = eventScreen(run);
  else if (run.screen === 'treasure') html = treasureScreen(run);
  else html = resultsScreen(run);
  if (app.overlay === 'deck' && run) html += deckOverlayHTML(run);
  if (app.overlay === 'help') html += helpOverlayHTML();
  root.innerHTML = html + toastHTML();
}
app.rerender = render;

// After any combat action: victory draft, boss ending or defeat.
function afterCombatCheck() {
  const run = app.run;
  const result = checkVictory(run, run.combat);
  if (result === 'won') {
    const room = run.rooms[run.roomId];
    if (run.hp >= run.combat.startHp) run.stats.flawless += 1;
    const gold = (room.kind === 'boss' ? 90 : room.kind === 'elite' ? 65 : 38)
      + app.rng.int(0, 18) + (run.relics.includes('golden-trowel') ? 15 : 0);
    run.gold += gold;
    run.stats.goldEarned += gold;
    sfx.win();
    log(run, `Victory! +${gold} gold.`);
    run.reward = { cards: draftChoices(run, app.rng, room.kind), gold };
    run.combat = null;
    if (room.kind === 'boss' && room.wing === 2) {
      run.rooms[run.roomId].done = true;
      run.stats.wings = 3;
      run.stats.scoreByWing[2] += 420;
      endRun(run, true);
    } else {
      run.screen = 'draft';
    }
  } else if (result === 'lost') {
    sfx.hurt();
    endRun(run, false);
  }
  syncStats(run);
}
function playSelected(targetIdx) {
  const run = app.run;
  const combat = run.combat;
  if (!combat || combat.selected < 0) return;
  const card = CARD_BY_ID[combat.hand[combat.selected].id];
  const err = playCard(run, combat, combat.selected, targetIdx, app.rng);
  if (err) { showToast(err); return; }
  if (card.kind === 'seed') sfx.plant();
  else if (card.fx.bee) sfx.bee();
  else if (card.fx.dmg || card.fx.all) sfx.hit();
  else sfx.play();
  afterCombatCheck();
  render();
}
const actions = {
  'new-run': (arg) => {
    const seed = hashSeed(`glasshouse-${Date.now()}-${arg}`);
    app.rng = makeRng(seed);
    app.run = newRun(seed);
    startMusic();
    sfx.bloom();
    showToast('Re-bloom the three wings, Wren!');
    render();
  },
  load: (arg) => {
    const run = loadRun(Number(arg));
    if (run) { app.run = run; app.rng = makeRng(run.seed + run.rooms.filter((r) => r.done).length); }
    render();
  },
  save: (arg) => { if (app.run) showToast(saveRun(Number(arg), app.run) ? `Saved to slot ${arg}.` : 'Save failed.'); },
  title: () => { if (app.run) app.run.screen = 'title'; render(); },
  help: () => { app.overlay = 'help'; render(); },
  deck: () => { app.overlay = 'deck'; render(); },
  'close-overlay': () => { app.overlay = null; render(); },
  room: (arg) => {
    const run = app.run;
    const id = Number(arg);
    if (!nextRooms(run.rooms, run.roomId).includes(id)) { showToast('That room is not next on the trellis.'); return; }
    sfx.click();
    enterRoom(run, app.rng, id);
    render();
  },
  card: (arg) => {
    const run = app.run;
    const combat = run.combat;
    const idx = Number(arg);
    const card = CARD_BY_ID[combat.hand[idx].id];
    const needsTarget = card.fx.dmg || card.fx.poison || card.fx.vuln || card.fx.chill;
    if (combat.selected === idx || !needsTarget) {
      combat.selected = idx;
      playSelected(0);
    } else {
      combat.selected = idx;
      showToast(`${card.name}: now click a foe.`);
      render();
    }
  },
  target: (arg) => playSelected(Number(arg)),
  harvest: (arg) => {
    const run = app.run;
    if (harvestBed(run, run.combat, Number(arg), 0, app.rng)) {
      sfx.bloom();
      afterCombatCheck();
    } else showToast('That bed is not in bloom yet — it grows each turn.');
    render();
  },
  potion: (arg) => {
    const run = app.run;
    const id = run.potions[Number(arg)];
    if (!id || !run.combat) return;
    run.potions.splice(Number(arg), 1);
    const fx = {
      'growth-tonic': { growAll: 2 }, 'bee-bottle': { bee: 4 },
      'sun-draught': { energy: 2, draw: 2 }, 'bark-brew': { block: 18 },
    }[id];
    applyFx(run, run.combat, fx, 0, app.rng, POTION_BY_ID[id].name);
    sfx.bee();
    afterCombatCheck();
    render();
  },
  'end-turn': () => {
    const run = app.run;
    const result = endTurn(run, run.combat, app.rng);
    sfx.click();
    if (result === 'lost') endRun(run, false);
    else if (result === 'won') afterCombatCheck();
    render();
  },
  draft: (arg) => {
    const run = app.run;
    const id = run.reward.cards[Number(arg)];
    run.deck.push({ id, up: false });
    sfx.coin();
    showToast(`${CARD_BY_ID[id].name} added to the deck.`);
    finishRoom(run, app.rng);
    render();
  },
  'draft-skip': () => {
    app.run.gold += 15;
    finishRoom(app.run, app.rng);
    render();
  },
  'buy-card': (arg) => {
    const run = app.run;
    const i = Number(arg);
    const id = run.shop.cards[i];
    const price = Math.round(rarityPrice(CARD_BY_ID[id]) * (run.relics.includes('quills-abacus') ? 0.8 : 1));
    if (run.gold < price) return;
    run.gold -= price;
    run.shop.soldCards.push(i);
    run.deck.push({ id, up: false });
    sfx.coin();
    render();
  },
  'buy-relic': (arg) => {
    const run = app.run;
    const i = Number(arg);
    const id = run.shop.relics[i];
    const price = Math.round(RELIC_BY_ID[id].price * (run.relics.includes('quills-abacus') ? 0.8 : 1));
    if (run.gold < price) return;
    run.gold -= price;
    run.shop.soldRelics.push(i);
    gainRelic(run, id);
    sfx.coin();
    render();
  },
  'buy-potion': (arg) => {
    const run = app.run;
    const i = Number(arg);
    const id = run.shop.potions[i];
    const price = Math.round(POTION_BY_ID[id].price * (run.relics.includes('quills-abacus') ? 0.8 : 1));
    if (run.gold < price) return;
    run.gold -= price;
    run.shop.soldPotions.push(i);
    run.potions.push(id);
    sfx.coin();
    render();
  },
  'leave-room': () => { finishRoom(app.run, app.rng); render(); },
  'rest-heal': () => {
    const run = app.run;
    run.hp = Math.min(run.maxHp, run.hp + Math.round(run.maxHp * 0.3));
    sfx.bloom();
    finishRoom(run, app.rng);
    render();
  },
  'rest-upgrade': (arg) => {
    const run = app.run;
    run.deck[Number(arg)].up = true;
    sfx.bloom();
    finishRoom(run, app.rng);
    render();
  },
  'rest-prune': () => {
    const run = app.run;
    const idx = run.deck.findIndex((e) => CARD_BY_ID[e.id].rarity === 'common' && !e.up);
    if (idx >= 0 && run.deck.length > 6) run.deck.splice(idx, 1);
    finishRoom(run, app.rng);
    render();
  },
  'event-choice': (arg) => {
    const run = app.run;
    const choice = run.event.choices[Number(arg)];
    const note = applyEventFx(run, app.rng, choice.fx);
    showToast(`Event: ${note}.`);
    finishRoom(run, app.rng);
    render();
  },
  'take-treasure': () => {
    const run = app.run;
    gainRelic(run, run.reward.relic);
    run.gold += run.reward.gold;
    sfx.coin();
    finishRoom(run, app.rng);
    render();
  },
};
app.act = (name, arg) => { if (actions[name]) actions[name](arg); };

root.addEventListener('click', (event) => {
  const el = event.target.closest('[data-act]');
  if (!el) return;
  const name = el.dataset.act;
  if (name === 'close-overlay' && event.target !== el && !event.target.closest('button')) return;
  app.act(name, el.dataset.arg);
});
document.addEventListener('keydown', (event) => {
  const run = app.run;
  if (!run) return;
  const key = event.key.toLowerCase();
  if (key === 'd') { app.overlay = app.overlay === 'deck' ? null : 'deck'; render(); }
  if (key === 'escape') { app.overlay = null; render(); }
  if (run.screen !== 'combat' || !run.combat) return;
  if (key === 'e') actions['end-turn']();
  const n = Number(key);
  if (n >= 1 && n <= 6 && run.combat.hand[n - 1]) actions.card(String(n - 1));
});

// Deterministic screenshot modes for the judging frames.
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) {
  app.run = shotState(shot);
  app.rng = makeRng(424242);
} else if (params.get('seed')) {
  const seed = Number(params.get('seed'));
  app.rng = makeRng(seed);
  app.run = newRun(seed);
}
render();
