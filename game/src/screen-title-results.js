// Title screen with 3 save slots, and the results screen: per-wing score
// graph, feats earned, the final bloom and Professor Frost's grade.
import { COMPANIONS } from './companions.js';
import { FEATS, earnedFeats } from './feats.js';
import { slotSummary, totalScore } from './state.js';
import { gardenerSVG, companionSVG, plantSVG, beeSVG, glasshouseBackdrop } from './art.js';
import { hudHTML, esc } from './render-helpers.js';

export function titleScreen() {
  const slots = [1, 2, 3].map((slot) => {
    const s = slotSummary(slot);
    return `<div class="panel slot"><div class="slot-name">Save Slot ${slot}</div>
      ${s ? `<p style="font-size:13.5px">♥ ${s.hp}/${s.maxHp} · ${s.gold} gold<br>${s.rooms}/18 rooms · deck ${s.deck}</p>
             <button class="btn" data-act="load" data-arg="${slot}" style="margin-top:7px">Continue</button>`
          : `<p style="font-size:13.5px">Empty page</p>
             <button class="btn amber" data-act="new-run" data-arg="${slot}" style="margin-top:7px">New Run</button>`}
    </div>`;
  }).join('');
  return `${glasshouseBackdrop(0)}
  <div class="screen"><div class="title-wrap">
    <div>
      <div class="game-title">The Glasshouse<br><span class="accent">Ledger</span> ✿</div>
      <div class="title-inventory">42 seed cards · 14 relic tools · 12 pest kinds · 3 glass wings<br>
      18-room trellis map · 4 turning seasons · 16 feats</div>
      <p class="title-story">Wren Halloway, head gardener, must re-bloom the Fern, Orchid and Frost wings
      before <b>King Frost-in-Glass</b> seals the great glasshouse in ice. Plant seeds in three soil beds,
      grow them through the turning seasons, harvest the blooms — and let Tamsin's bees do the stinging.</p>
      <div class="slot-row">${slots}</div>
      <p style="margin-top:14px;display:flex;gap:10px">
        <button class="btn terra" data-act="new-run" data-arg="0" style="font-size:19px">▶ Start a New Run</button>
        <button class="btn" data-act="help">How to Play</button>
      </p>
    </div>
    <div class="panel" style="text-align:center">
      ${gardenerSVG(178)}
      <div style="display:flex;justify-content:center;gap:6px;margin-top:2px">
        ${companionSVG('bram', 66)}${companionSVG('quill', 66)}${companionSVG('tamsin', 66)}${companionSVG('frost', 66)}
      </div>
      <p style="font-size:13.5px;line-height:1.45"><b>Old Bram</b> · <b>Miss Quill</b> · <b>Tamsin</b> · <b>Professor Frost</b><br>
      <i>“I grade blooms, not intentions.”</i></p>
      <div class="howto" style="text-align:left;margin-top:10px">
        <b>Plant → Grow → Bloom</b> in 3 soil beds · <b>Season Wheel</b> turns each turn ·
        chain flowers to summon <b>pollinator bees</b> ${beeSVG(24)}
      </div>
    </div>
  </div></div>`;
}

// Results: final bloom, Professor Frost's grade, wing graph and feats.
export function resultsScreen(run) {
  const s = run.stats;
  const won = s.won;
  const score = totalScore(run);
  const maxWing = Math.max(1, ...s.scoreByWing);
  const wingNames = ['Fern Wing', 'Orchid Wing', 'Frost Wing'];
  const wingColors = ['#5da85f', '#e86a92', '#7ec3e8'];
  const bars = s.scoreByWing.map((v, i) => `
    <div class="score-bar"><div class="val">${v}</div>
      <div class="bar" style="height:${Math.max(14, (v / maxWing) * 168)}px;background:linear-gradient(${wingColors[i]}, ${wingColors[i]}99)"></div>
      <div class="lbl">${wingNames[i]}</div></div>`).join('');
  const earned = earnedFeats({ ...s, deckSize: run.deck.length, relics: run.relics.length });
  const featHTML = FEATS.map((f) => {
    const has = earned.includes(f);
    return `<div class="feat ${has ? 'earned' : 'locked'}">${has ? '★' : '☆'} ${esc(f.name)}</div>`;
  }).join('');
  return `${glasshouseBackdrop(2)}
  <div class="screen">
    ${hudHTML(run, `<span class="stat">Final Score ${score}</span>`)}
    <div class="results-wrap">
      <div class="panel final-bloom">
        <h2 style="color:var(--leaf-dark);font-size:25px">${won ? '✿ Spring Returns!' : '❄ The Glasshouse Freezes…'}</h2>
        <div>${plantSVG(won ? 'orchid' : 'frostlily', 4, 128)}${plantSVG('sunflower', 4, 104)}${plantSVG('rose', 4, 104)}</div>
        <div class="grade-seal">${esc(s.grade || 'C')}</div>
        <p style="font-size:14.5px"><b>Professor Frost's grade</b><br>
        <i>“${esc(won ? COMPANIONS.frost.lines.win : COMPANIONS.frost.lines.boss)}”</i></p>
        <p style="margin-top:12px"><button class="btn terra" data-act="new-run" data-arg="0">New Run</button>
        <button class="btn" data-act="title">Title</button></p>
      </div>
      <div class="panel">
        <h3 style="color:var(--leaf-dark);font-size:20px;text-align:center">Score by Glass Wing — total ${score}</h3>
        <div class="score-graph">${bars}</div>
        <h3 style="color:var(--leaf-dark);margin:10px 0 7px">Feats Earned — ${earned.length}/16</h3>
        <div class="feat-list">${featHTML}</div>
      </div>
      <div class="panel">
        <h3 style="color:var(--leaf-dark);font-size:20px">Run Ledger</h3>
        <table class="stat-table">
          <tr><td>Rooms cleared</td><td>${run.rooms.filter((r) => r.done).length}/18</td></tr>
          <tr><td>Wings re-bloomed</td><td>${s.wings}/3</td></tr>
          <tr><td>Blooms harvested</td><td>${s.blooms}</td></tr>
          <tr><td>Bees summoned</td><td>${s.bees}</td></tr>
          <tr><td>Pests felled</td><td>${s.kills}</td></tr>
          <tr><td>Cards played</td><td>${s.cardsPlayed}</td></tr>
          <tr><td>Damage dealt</td><td>${s.damageDealt}</td></tr>
          <tr><td>Season turns</td><td>${s.seasons}</td></tr>
          <tr><td>Gold earned</td><td>${s.goldEarned}</td></tr>
          <tr><td>Deck size</td><td>${run.deck.length} cards</td></tr>
          <tr><td>Relic tools</td><td>${run.relics.length}/14</td></tr>
          <tr><td>HP remaining</td><td>${Math.max(0, run.hp)}/${run.maxHp}</td></tr>
        </table>
        <div style="display:flex;gap:8px;align-items:center;margin-top:12px">
          ${companionSVG('bram', 54)}${companionSVG('quill', 54)}${companionSVG('tamsin', 54)}
          <p style="font-size:13px"><i>“${esc(won ? COMPANIONS.bram.lines.win : COMPANIONS.tamsin.lines.start)}”</i></p>
        </div>
      </div>
    </div>
  </div>`;
}
