// The trellis map: 18 rooms across 3 glass wings, with side panels for
// deck summary, relics and companion dialog.
import { CARD_BY_ID } from './cards.js';
import { RELIC_BY_ID } from './relics.js';
import { COMPANIONS } from './companions.js';
import { WINGS, ROOM_META, nextRooms } from './trellis-map.js';
import { companionSVG, gardenerSVG, glasshouseBackdrop, relicIcon } from './art.js';
import { hudHTML, esc } from './render-helpers.js';

function trellisSVG(run) {
  const reachable = nextRooms(run.rooms, run.roomId);
  const links = [];
  for (let i = 0; i < run.rooms.length - 1; i++) {
    const a = run.rooms[i], b = run.rooms[i + 1];
    if (a.wing === b.wing || a.step === 5) {
      links.push(`<path d="M${a.x} ${a.y} Q${(a.x + b.x) / 2} ${(a.y + b.y) / 2 - 34} ${b.x} ${b.y}"
        stroke="${a.done ? '#3e8e5a' : '#a8763e'}" stroke-width="4" fill="none" stroke-dasharray="${a.done ? '0' : '7 6'}"/>`);
    }
  }
  const wingBands = WINGS.map((w, i) => `
    <rect x="18" y="${34 + i * 150}" width="912" height="138" rx="18" fill="${w.sky}" opacity=".75"/>
    <text x="36" y="${62 + i * 150}" font-size="21" font-weight="bold" fill="hsl(${w.hue} 55% 30%)">${w.name}</text>
    <text x="36" y="${86 + i * 150}" font-size="13.5" fill="#6b543a">Boss: ${['Mother Mildew', 'The Locust Cantor', 'King Frost-in-Glass'][i]}</text>`).join('');
  const nodes = run.rooms.map((room) => {
    const meta = ROOM_META[room.kind];
    const isNext = reachable.includes(room.id);
    const isHere = room.id === run.roomId;
    return `<g class="room-node" data-act="room" data-arg="${room.id}" opacity="${room.done ? 0.5 : 1}">
      ${isNext ? `<circle cx="${room.x}" cy="${room.y}" r="40" fill="#f7d154" opacity=".55"/>` : ''}
      <circle cx="${room.x}" cy="${room.y}" r="${room.kind === 'boss' ? 34 : 28}" fill="${meta.color}"
        stroke="${isHere ? '#c94f2e' : '#fff8ea'}" stroke-width="${isHere ? 5 : 3.5}"/>
      <text x="${room.x}" y="${room.y + 8}" text-anchor="middle" font-size="24" fill="#fff" font-weight="bold">${meta.glyph}</text>
      <text x="${room.x}" y="${room.y + 52}" text-anchor="middle" font-size="13" font-weight="bold" fill="#4a3b2a">${meta.label}</text>
      ${room.done ? `<text x="${room.x + 24}" y="${room.y - 20}" font-size="19" fill="#2c6b42" font-weight="bold">✓</text>` : ''}
    </g>`;
  }).join('');
  return `<svg viewBox="0 0 948 500">${wingBands}${links}${nodes}</svg>`;
}
export function mapScreen(run) {
  const companion = COMPANIONS[run.companion];
  const deckCounts = {};
  run.deck.forEach((e) => { deckCounts[e.id] = (deckCounts[e.id] || 0) + 1; });
  const deckChips = Object.entries(deckCounts).slice(0, 10)
    .map(([id, n]) => `<span>${esc(CARD_BY_ID[id].name)}${n > 1 ? ` ×${n}` : ''}</span>`).join('');
  const relicList = run.relics.map((id) => {
    const r = RELIC_BY_ID[id];
    return `<li title="${esc(r.text)}">${relicIcon(r.icon, 20)} <b>${esc(r.name)}</b></li>`;
  }).join('');
  const done = run.rooms.filter((r) => r.done).length;
  return `${glasshouseBackdrop(0)}
  <div class="screen">
    ${hudHTML(run, `<span class="stat">Rooms ${done}/18</span>`)}
    <div class="map-wrap">
      <div class="map-board">${trellisSVG(run)}</div>
      <div class="side-stack">
        <div class="side-card" style="display:flex;gap:10px;align-items:center">
          ${companionSVG(run.companion, 62)}
          <div><h3>${esc(companion.name)}</h3>
          <p><i>“${esc(companion.lines[run.mood] || companion.lines.start)}”</i></p></div>
        </div>
        <div class="side-card"><h3>Wren's Deck — ${run.deck.length} cards</h3>
          <div class="deck-mini">${deckChips}</div>
          <p style="margin-top:6px">Blooms harvested: <b>${run.stats.blooms}</b> · Bees summoned: <b>${run.stats.bees}</b> · Pests felled: <b>${run.stats.kills}</b></p>
        </div>
        <div class="side-card"><h3>Relic Tools (${run.relics.length}/14)</h3><ul>${relicList}</ul></div>
        <div class="side-card"><h3>Choose the next room</h3>
          <p>The glowing room is next. Battles draft cards; elites guard relics; benches heal, upgrade or prune.</p>
          <p style="margin-top:7px;display:flex;gap:8px">
            <button class="btn amber" data-act="save" data-arg="1">Save Slot 1</button>
            <button class="btn" data-act="title">Title</button>
          </p>
        </div>
      </div>
    </div>
  </div>`;
}
export function heroTeaserHTML() {
  return gardenerSVG(150);
}
