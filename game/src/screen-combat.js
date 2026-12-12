// Combat screen: hero, soil beds, season wheel, foes with intent pills,
// hand fan, energy orb, piles, combat log and the mini trellis strip.
import { CARD_BY_ID, cardCost } from './cards.js';
import { intentLabel } from './pests.js';
import { POTION_BY_ID } from './relics.js';
import { COMPANIONS } from './companions.js';
import { SEASONS, STAGES } from './combat.js';
import { gardenerSVG, pestSVG, plantSVG, beeSVG, companionSVG, seasonWheelSVG, glasshouseBackdrop } from './art.js';
import { hudHTML, hpBar, cardHTML, miniTrellisHTML, esc } from './render-helpers.js';

function statusChips(combat) {
  const chips = [];
  if (combat.block > 0) chips.push(`⛨ Block ${combat.block}`);
  if (combat.str > 0) chips.push(`⚔ Strength +${combat.str}`);
  if (combat.thorns > 0) chips.push(`✜ Thorns ${combat.thorns}`);
  if (combat.weak > 0) chips.push(`Weak ${combat.weak}`);
  return chips.map((c) => `<span class="status-chip">${c}</span>`).join('');
}
// One pest with its intent pill, HP bar and status line.
function foeHTML(foe, idx, selected) {
  if (foe.hp <= 0) return '';
  const intent = foe.pattern[foe.intentIdx % foe.pattern.length];
  const pillCls = intent[0] === 'block' ? 'guard' : intent[0] === 'buff' || intent[0] === 'charge' ? 'buff'
    : intent[0] === 'debuff' || intent[0] === 'summon' ? 'debuff' : '';
  const status = [
    foe.block > 0 ? `⛨${foe.block}` : '', foe.poison > 0 ? `☠ Poison ${foe.poison}` : '',
    foe.weak > 0 ? `Weak ${foe.weak}` : '', foe.vuln > 0 ? `Vuln ${foe.vuln}` : '',
    foe.str > 0 ? `Str +${foe.str}` : '', foe.chill > 0 ? `❄ Chilled -${foe.chill}` : '',
  ].filter(Boolean).join(' · ');
  return `<div class="foe ${selected >= 0 ? 'targetable' : ''}" data-act="target" data-arg="${idx}">
    <span class="intent-pill ${pillCls}">${esc(intentLabel(intent, foe.chill))}</span>
    <div class="foe-art">${pestSVG(foe.body, foe.boss ? 148 : 124, foe.boss)}</div>
    <div class="foe-name">${esc(foe.name)}</div>
    ${hpBar(foe.hp, foe.maxHp)}
    <div class="foe-status">${status}</div>
  </div>`;
}
function bedHTML(bed, idx) {
  const blooming = bed.species && bed.stage >= 4;
  const pips = bed.species ? '●'.repeat(bed.stage) + '○'.repeat(4 - bed.stage) : '○○○○';
  return `<div class="bed ${blooming ? 'bloom' : ''}" data-act="harvest" data-arg="${idx}"
    title="${blooming ? 'Click to harvest!' : 'Soil bed'}">
    ${blooming ? '<span class="harvest-tag">HARVEST!</span>' : ''}
    ${plantSVG(bed.species, bed.stage, 92)}
    <div class="bed-label">${bed.species ? `${bed.species} · ${STAGES[bed.stage]}` : 'empty soil bed'}</div>
    <div class="stage-pips">${pips}</div>
  </div>`;
}
export function combatScreen(run) {
  const combat = run.combat;
  const season = SEASONS[combat.season];
  const companion = COMPANIONS[run.companion];
  const hand = combat.hand.map((entry, i) => {
    const card = CARD_BY_ID[entry.id];
    const cost = combat.firstCardFree ? 0 : cardCost(card, entry.up);
    const mid = (combat.hand.length - 1) / 2;
    return cardHTML(entry, {
      rot: (i - mid) * 4.5, key: i + 1, act: 'card', arg: i,
      selected: combat.selected === i, unaffordable: cost > combat.energy,
    });
  }).join('');
  const logLines = run.log.slice(-9).map((l) => `<div>${esc(l)}</div>`).join('');
  const potions = run.potions.map((id, i) =>
    `<button class="potion-chip" data-act="potion" data-arg="${i}" title="${esc(POTION_BY_ID[id].text)}">⚗ ${esc(POTION_BY_ID[id].name)}</button>`).join('');
  return `${glasshouseBackdrop(combat.wing)}
  <div class="screen">
    ${hudHTML(run, `<span class="stat">Turn ${combat.turn}</span><span class="stat">${season.icon} ${season.name}</span>`)}
    <div class="combat-stage">
      <div class="hero-col">
        <div class="hero-frame">${gardenerSVG(168)}
          <div class="hero-name">Wren Halloway</div>
          ${hpBar(run.hp, run.maxHp)}
          <div class="status-row">${statusChips(combat)}</div>
        </div>
        <div class="companion-box">${companionSVG(run.companion, 52)}
          <div><div class="who">${esc(companion.name)} · ${esc(companion.role)}</div>
          <div class="line">“${esc(companion.lines[run.mood] || companion.lines.battle)}”</div></div>
        </div>
      </div>
      <div class="center-col">
        <div class="banner">${esc(combat.banner || 'Plant seeds. Grow blooms. Mind the intents.')}</div>
        <div class="wheel-row">${seasonWheelSVG(combat.season, 96)}
          <div class="season-caption">${season.icon} ${season.name}<br>${season.text}<br>
          <span style="font-weight:normal">Wheel turns each turn · ${beeSVG(26)} bees stung ${run.stats.bees}×</span></div>
        </div>
        <div class="beds-row">${combat.beds.map(bedHTML).join('')}</div>
        ${miniTrellisHTML(run)}
      </div>
      <div class="foes-col">${combat.foes.map((f, i) => foeHTML(f, i, combat.selected)).join('')}</div>
    </div>
    <div class="combat-bottom">
      <div class="log-box"><div class="log-title">GLASSHOUSE LOG</div>${logLines}</div>
      <div class="hand">${hand || '<p style="font-weight:bold">Hand empty — end the turn.</p>'}</div>
      <div class="piles-col">
        <div class="energy-orb" title="Energy">${combat.energy}/${run.energyMax}</div>
        <div class="pile-row">
          <div class="pile">DRAW<span class="n">${combat.drawPile.length}</span></div>
          <div class="pile discard">DISCARD<span class="n">${combat.discard.length}</span></div>
        </div>
        <div class="potions-row">${potions}</div>
        <button class="btn terra" data-act="end-turn" style="font-size:19px;padding:10px 30px">End Turn (E)</button>
      </div>
    </div>
  </div>`;
}
