// Between-fight rooms: card draft reward, Miss Quill's shop, the potting
// bench (rest), companion events and the seed vault (treasure).
import { CARD_BY_ID, rarityPrice } from './cards.js';
import { RELIC_BY_ID, POTION_BY_ID } from './relics.js';
import { COMPANIONS } from './companions.js';
import { companionSVG, gardenerSVG, plantSVG, glasshouseBackdrop, relicIcon } from './art.js';
import { hudHTML, cardHTML, esc } from './render-helpers.js';

function deckSummaryPanel(run) {
  const counts = {};
  run.deck.forEach((e) => { counts[e.id] = (counts[e.id] || 0) + 1; });
  const rows = Object.entries(counts).slice(0, 12).map(([id, n]) => {
    const c = CARD_BY_ID[id];
    return `<div class="mini-card" style="--hue:${c.hue}"><b>${esc(c.name)}${n > 1 ? ` ×${n}` : ''}</b>${c.kind} · ${c.cost}⚡</div>`;
  }).join('');
  return `<div class="side-card"><h3>Your Deck — ${run.deck.length} cards</h3>
    <div class="deck-grid" style="justify-content:flex-start">${rows}</div></div>`;
}
export function draftScreen(run) {
  const reward = run.reward;
  const cards = reward.cards.map((id, i) =>
    `<div>${cardHTML({ id, up: false }, { big: true, act: 'draft', arg: i })}
     <div class="price-tag">${CARD_BY_ID[id].rarity} · worth ${rarityPrice(CARD_BY_ID[id])} gold</div></div>`).join('');
  return `${glasshouseBackdrop(1)}
  <div class="screen">
    ${hudHTML(run, `<span class="stat">Reward +${reward.gold} gold</span>`)}
    <div class="draft-wrap">
      <div>
        <h2 class="screen-title">✿ Choose a Seed Card</h2>
        <p class="screen-sub">The pests wilt; the ledger gains a page. Draft 1 of 3 — or skip for 15 gold.</p>
        <div class="draft-cards">${cards}</div>
        <p style="text-align:center;margin-top:12px">
          <button class="btn amber" data-act="draft-skip">Skip (+15 gold)</button></p>
        <div class="panel" style="margin:14px auto 0;max-width:760px;padding:10px 16px">
          <h3 style="color:var(--leaf-dark);text-align:center">§ Miss Quill's Shop — next stop prices</h3>
          <div style="display:flex;gap:12px;justify-content:center;margin-top:7px;flex-wrap:wrap">
            ${['seed-venus', 'glass-dome', 'beekeepers-hum'].map((id) => {
              const c = CARD_BY_ID[id];
              return `<span class="status-chip" style="font-size:14px">${esc(c.name)} · ${rarityPrice(c)} gold</span>`;
            }).join('')}
            <span class="status-chip" style="font-size:14px">Relic tools 110–180 gold</span>
            <span class="status-chip" style="font-size:14px">Potions 35–50 gold</span>
            <span class="status-chip" style="font-size:14px">You carry ${run.gold} gold</span>
          </div>
        </div>
      </div>
      <div class="side-stack">
        <div class="side-card" style="display:flex;gap:10px;align-items:center">
          ${companionSVG('tamsin', 58)}
          <div><h3>Tamsin, Beekeeper</h3><p><i>“${esc(COMPANIONS.tamsin.lines.battle)}”</i></p></div>
        </div>
        ${deckSummaryPanel(run)}
        <div class="side-card"><h3>Shop Preview — Miss Quill</h3>
          <p>Next shop: cards 45–130 gold · relic tools 110–180 · potions 35–50. You carry <b>${run.gold} gold</b>.</p></div>
      </div>
    </div>
  </div>`;
}
export function shopScreen(run) {
  const shop = run.shop;
  const discount = run.relics.includes('quills-abacus') ? 0.8 : 1;
  const price = (p) => Math.round(p * discount);
  const cardItems = shop.cards.map((id, i) => {
    const c = CARD_BY_ID[id];
    const p = price(rarityPrice(c));
    return `<div class="shop-item" style="border-color:hsl(${c.hue} 55% 42%)">
      <div class="nm">${esc(c.name)}</div><div class="tx">${esc(c.text)}</div>
      <button class="btn amber" data-act="buy-card" data-arg="${i}" ${run.gold < p || shop.soldCards.includes(i) ? 'disabled' : ''}>
      ${shop.soldCards.includes(i) ? 'Sold' : `Buy · ${p} gold`}</button></div>`;
  }).join('');
  const relicItems = shop.relics.map((id, i) => {
    const r = RELIC_BY_ID[id];
    const p = price(r.price);
    return `<div class="shop-item"><div style="font-size:30px">${relicIcon(r.icon, 34)}</div>
      <div class="nm">${esc(r.name)}</div><div class="tx">${esc(r.text)}</div>
      <button class="btn amber" data-act="buy-relic" data-arg="${i}" ${run.gold < p || shop.soldRelics.includes(i) ? 'disabled' : ''}>
      ${shop.soldRelics.includes(i) ? 'Sold' : `Buy · ${p} gold`}</button></div>`;
  }).join('');
  const potionItems = shop.potions.map((id, i) => {
    const p = POTION_BY_ID[id];
    return `<div class="shop-item"><div style="font-size:28px">⚗</div>
      <div class="nm">${esc(p.name)}</div><div class="tx">${esc(p.text)}</div>
      <button class="btn amber" data-act="buy-potion" data-arg="${i}" ${run.gold < price(p.price) || shop.soldPotions.includes(i) ? 'disabled' : ''}>
      ${shop.soldPotions.includes(i) ? 'Sold' : `Buy · ${price(p.price)} gold`}</button></div>`;
  }).join('');
  return `${glasshouseBackdrop(1)}
  <div class="screen">
    ${hudHTML(run)}
    <div style="padding:12px 26px;flex:1">
      <h2 class="screen-title">§ Miss Quill's Seed Shop</h2>
      <p class="screen-sub">“${esc(COMPANIONS.quill.lines.shop)}” — you carry ${run.gold} gold.</p>
      <div style="display:grid;grid-template-columns:210px 1fr;gap:18px;margin-top:12px">
        <div class="panel" style="text-align:center">${companionSVG('quill', 130)}
          <h3 style="color:var(--leaf-dark)">Miss Quill</h3><p style="font-size:13.5px">Seed Merchant<br>14 relic tools exist;<br>she stocks the finest.</p>
          <button class="btn terra" data-act="leave-room" style="margin-top:12px">Leave Shop</button></div>
        <div>
          <div class="shop-grid">${cardItems}</div>
          <div class="shop-grid" style="margin-top:10px">${relicItems}${potionItems}</div>
        </div>
      </div>
    </div>
  </div>`;
}
export function restScreen(run) {
  const heal = Math.round(run.maxHp * 0.3);
  const upgradable = run.deck.map((e, i) => ({ e, i })).filter(({ e }) => !e.up).slice(0, 6);
  const upgradeCards = upgradable.map(({ e, i }) => {
    const c = CARD_BY_ID[e.id];
    return `<div class="mini-card" style="--hue:${c.hue}" data-act="rest-upgrade" data-arg="${i}"><b>${esc(c.name)} → +</b>${esc(c.text)}</div>`;
  }).join('');
  return `${glasshouseBackdrop(0)}
  <div class="screen">
    ${hudHTML(run)}
    <div style="padding:18px 30px;flex:1">
      <h2 class="screen-title">☾ The Potting Bench</h2>
      <p class="screen-sub">“${esc(COMPANIONS.bram.lines.rest)}” — Old Bram pours compost tea.</p>
      <div class="choice-row">
        <div class="panel choice-card">${plantSVG('lavender', 4, 92)}
          <h3>Rest &amp; Heal</h3><p>Recover ${heal} HP (30% of max). Currently ${run.hp}/${run.maxHp}.</p>
          <button class="btn" data-act="rest-heal">Heal ${heal} HP</button></div>
        <div class="panel choice-card" style="width:420px">
          <h3>Upgrade a Card</h3><p>Sharpen one card into its + version. Pick:</p>
          <div class="deck-grid">${upgradeCards || '<p>All cards upgraded!</p>'}</div></div>
        <div class="panel choice-card">${gardenerSVG(96)}
          <h3>Prune the Deck</h3><p>Remove your weakest card (first common) for a leaner ledger. Deck: ${run.deck.length} cards.</p>
          <button class="btn amber" data-act="rest-prune">Prune 1 Card</button></div>
      </div>
    </div>
  </div>`;
}
export function eventScreen(run) {
  const ev = run.event;
  const companion = COMPANIONS[ev.who];
  const choices = ev.choices.map((ch, i) =>
    `<div class="panel choice-card"><h3>Choice ${i + 1}</h3><p>${esc(ch.label)}</p>
     <button class="btn" data-act="event-choice" data-arg="${i}">Choose</button></div>`).join('');
  return `${glasshouseBackdrop(0)}
  <div class="screen">
    ${hudHTML(run)}
    <div style="padding:22px 40px;flex:1">
      <h2 class="screen-title">? ${esc(ev.title)}</h2>
      <div class="panel" style="max-width:820px;margin:16px auto;display:flex;gap:18px;align-items:center">
        ${companionSVG(ev.who, 118)}
        <div><h3 style="color:var(--leaf-dark);font-size:20px">${esc(companion.name)} · ${esc(companion.role)}</h3>
        <p style="font-size:16.5px;line-height:1.55;margin-top:6px">${esc(ev.text)}</p></div>
      </div>
      <div class="choice-row">${choices}</div>
    </div>
  </div>`;
}
export function treasureScreen(run) {
  const t = run.reward;
  return `${glasshouseBackdrop(1)}
  <div class="screen">
    ${hudHTML(run)}
    <div style="padding:26px 40px;flex:1;text-align:center">
      <h2 class="screen-title">◆ The Seed Vault</h2>
      <p class="screen-sub">A brass drawer sighs open. Inside: a relic tool and ${t.gold} gold.</p>
      <div class="panel" style="width:430px;margin:20px auto">
        <div style="font-size:54px">${relicIcon(RELIC_BY_ID[t.relic].icon, 60)}</div>
        <h3 style="font-size:23px;color:var(--leaf-dark)">${esc(RELIC_BY_ID[t.relic].name)}</h3>
        <p style="font-size:15.5px;margin:8px 0">${esc(RELIC_BY_ID[t.relic].text)}</p>
        <button class="btn amber" data-act="take-treasure" style="font-size:18px">Take Relic + ${t.gold} Gold</button>
      </div>
      <div>${plantSVG('orchid', 4, 90)}${plantSVG('sunflower', 4, 90)}${plantSVG('bluebell', 4, 90)}</div>
    </div>
  </div>`;
}
