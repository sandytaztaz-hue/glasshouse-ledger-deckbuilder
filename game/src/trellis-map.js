// The 18-room trellis: 3 glass wings, 6 rooms each, branching paths.
// Room kinds: battle, elite, event, shop, rest, treasure, boss.
export const WINGS = [
  { name: 'Fern Wing', hue: 140, boss: 'mother-mildew', sky: '#dff3d8' },
  { name: 'Orchid Wing', hue: 320, boss: 'locust-cantor', sky: '#ffe3ef' },
  { name: 'Frost Wing', hue: 205, boss: 'king-frost', sky: '#d9ecff' },
];
const LAYOUT = [
  ['battle', 'battle', 'event', 'elite', 'rest', 'boss'],
  ['battle', 'shop', 'battle', 'event', 'elite', 'boss'],
  ['battle', 'event', 'treasure', 'rest', 'elite', 'boss'],
];
export function buildTrellis(rng) {
  const rooms = [];
  for (let wing = 0; wing < 3; wing++) {
    for (let step = 0; step < 6; step++) {
      let kind = LAYOUT[wing][step];
      if (step === 2 && rng.chance(0.35)) kind = wing === 1 ? 'battle' : 'shop';
      if (step === 3 && rng.chance(0.3)) kind = 'treasure';
      rooms.push({
        id: wing * 6 + step, wing, step, kind,
        x: 90 + step * 150 + (step % 2 ? 18 : -10),
        y: 110 + wing * 150 + (step % 2 ? -26 : 26),
        done: false, branch: step % 2 === 0 ? 'upper vine' : 'lower vine',
      });
    }
  }
  return rooms;
}
// Map glyphs and colors per room kind, shared by map and mini-trellis.
export const ROOM_META = {
  battle: { label: 'Pest Battle', glyph: '✦', color: '#c94f2e' },
  elite: { label: 'Elite Pest', glyph: '♛', color: '#8e2f6e' },
  event: { label: 'Companion Event', glyph: '?', color: '#2e7d6b' },
  shop: { label: "Miss Quill's Shop", glyph: '§', color: '#b8860b' },
  rest: { label: 'Potting Bench', glyph: '☾', color: '#4a6fa5' },
  treasure: { label: 'Seed Vault', glyph: '◆', color: '#c9920e' },
  boss: { label: 'Wing Boss', glyph: '♜', color: '#5b2a86' },
};
export function nextRooms(rooms, currentId) {
  if (currentId < 0) return [0];
  const cur = rooms[currentId];
  if (cur.step === 5) return cur.wing < 2 ? [(cur.wing + 1) * 6] : [];
  return [currentId + 1];
}
