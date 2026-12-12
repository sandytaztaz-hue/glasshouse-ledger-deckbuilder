// Shared render pieces: HUD, cards, HP bars, mini trellis strip.
import { CARD_BY_ID, cardCost } from './cards.js';
import { RELIC_BY_ID } from './relics.js';
import { ROOM_META } from './trellis-map.js';
import { plantSVG, relicIcon } from './art.js';
import { app } from './app.js';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function hudHTML(run, extra = '') {
  const relics = run.relics.map((id) => {
    const r = RELIC_BY_ID[id];
    return `<span class="relic-chip" title="${esc(r.name)} — ${esc(r.text)}">${relicIcon(r.icon, 26)}</span>`;
  }).join('');
  const room = run.rooms[run.roomId];
  const where = room ? `${['Fern', 'Orchid', 'Frost'][room.wing]} Wing · Room ${room.step + 1}/6` : 'Glasshouse Gate';
  return `<div class="hud">
    <span class="title-chip">✿ The Glasshouse Ledger</span>
    <span class="stat hp">♥ ${run.hp}/${run.maxHp}</span>
    <span class="stat gold">● ${run.gold} gold</span>
    <span class="stat">Deck ${run.deck.length}</span>
    <span class="stat">${where}</span>
    ${extra}
    <span class="spacer"></span>
    <span class="relics-row">${relics}</span>
    <button class="btn small amber" data-act="deck">Deck (D)</button>
    <button class="btn small" data-act="help">How to Play</button>
  </div>`;
}
export function hpBar(hp, max, cls = '') {
  const pct = Math.max(0, Math.min(100, (hp / max) * 100));
  return `<div class="hpbar ${cls}"><div class="fill ${pct < 32 ? 'low' : ''}" style="width:${pct}%"></div><span>${Math.max(0, hp)} / ${max}</span></div>`;
}
export function cardArtHTML(card, size = 58) {
  if (card.kind === 'seed') return plantSVG(card.fx.plant, 4, size);
  const glyph = { strike: '⚔', guard: '⛨', trick: '✦', bloom: '✿' }[card.kind] || '✿';
  return `<span style="font-size:${size * 0.72}px;color:hsl(${card.hue} 60% 38%)">${glyph}</span>`;
}
export function cardHTML(entry, opts = {}) {
  const card = CARD_BY_ID[entry.id];
  const cost = opts.free ? 0 : cardCost(card, entry.up);
  const rot = opts.rot ?? 0;
  const lift = Math.abs(rot) * 1.6;
  return `<div class="card ${opts.big ? 'big' : ''} ${opts.selected ? 'selected' : ''} ${opts.unaffordable ? 'unaffordable' : ''}"
    style="--hue:${card.hue};transform:rotate(${rot}deg) translateY(${lift}px)"
    ${opts.act ? `data-act="${opts.act}" data-arg="${opts.arg ?? ''}"` : ''} title="${esc(card.name)}">
    <span class="cost">${cost}</span>
    <div class="card-name">${esc(card.name)}${entry.up ? '+' : ''}</div>
    <div class="card-kind">${card.kind} · ${card.rarity}</div>
    <div class="card-art">${cardArtHTML(card, opts.big ? 92 : 58)}</div>
    <div class="card-text">${esc(card.text)}${entry.up ? ' <b>(upgraded)</b>' : ''}</div>
    ${opts.key ? `<span class="key-hint">[${opts.key}]</span>` : ''}
  </div>`;
}
export function miniTrellisHTML(run) {
  let html = '<div class="mini-trellis"><span class="wing-tag">TRELLIS</span>';
  run.rooms.forEach((room, i) => {
    if (i > 0 && room.wing !== run.rooms[i - 1].wing) html += '<span class="wing-tag">›</span>';
    const meta = ROOM_META[room.kind];
    html += `<span class="dot ${room.done ? 'done' : ''} ${room.id === run.roomId ? 'here' : ''}"
      style="background:${meta.color}" title="${meta.label}">${meta.glyph}</span>`;
  });
  return html + '</div>';
}
// Full deck viewer overlay (D key or Deck button).
export function deckOverlayHTML(run) {
  const cards = run.deck.map((entry) => {
    const c = CARD_BY_ID[entry.id];
    return `<div class="mini-card" style="--hue:${c.hue}"><b>${esc(c.name)}${entry.up ? '+' : ''}</b>${c.kind} · cost ${cardCost(c, entry.up)}<br>${esc(c.text)}</div>`;
  }).join('');
  return `<div class="overlay" data-act="close-overlay"><div class="panel">
    <h2 class="screen-title">Wren's Deck — ${run.deck.length} cards</h2>
    <p class="screen-sub">42 seed cards exist in the Ledger; these are yours.</p>
    <div class="deck-grid" style="margin-top:12px">${cards}</div>
    <p style="text-align:center;margin-top:14px"><button class="btn" data-act="close-overlay">Close</button></p>
  </div></div>`;
}
export function helpOverlayHTML() {
  return `<div class="overlay" data-act="close-overlay"><div class="panel" style="width:760px">
    <h2 class="screen-title">How to Play</h2>
    <div class="howto" style="margin-top:10px">
      <p><b>Goal:</b> re-bloom the Fern, Orchid and Frost wings — 18 trellis rooms — before King Frost-in-Glass seals the glasshouse.</p>
      <p><b>Plant → Grow → Bloom:</b> seed cards go into 3 soil beds. Beds grow one stage each turn (seed, sprout, bud, BLOOM). Click a blooming bed to harvest its burst.</p>
      <p><b>Season Wheel:</b> turns every turn. Spring +1 draw, Summer +1 Strength, Autumn +6 Block &amp; 8 gold, Winter chills foe intents by 3.</p>
      <p><b>Pollinators:</b> chain 3 flower (seed) cards in a turn and bees sting random foes. Intent pills show what each pest will do next.</p>
      <p><b>Controls:</b> click a card, then click a foe to target it. Keys 1–6 play cards, E ends turn, D opens the deck.</p>
      <p><b>Between fights:</b> draft 1 of 3 cards, shop with Miss Quill, rest at the potting bench, and mind Professor Frost's final grade.</p>
    </div>
    <p style="text-align:center;margin-top:14px"><button class="btn" data-act="close-overlay">Back to the Glasshouse</button></p>
  </div></div>`;
}
export function toastHTML() {
  return app.toast ? `<div class="toast">${esc(app.toast)}</div>` : '';
}
