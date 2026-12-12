// Inline SVG art: Wren the gardener, distinct pests, growing plants,
// companions and glasshouse scenery. No emoji, no external images.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function gardenerSVG(size = 190) {
  return `<svg viewBox="0 0 200 240" width="${size}" height="${size * 1.2}" role="img" aria-label="Wren Halloway">
  <ellipse cx="100" cy="228" rx="62" ry="10" fill="#00000022"/>
  <path d="M70 150 L62 222 L88 222 L96 168 L104 168 L112 222 L138 222 L130 150 Z" fill="#5b4a8a"/>
  <path d="M58 218 h34 v10 h-38 z M108 218 h34 v10 h-38 z" fill="#6b4423"/>
  <path d="M62 84 Q100 66 138 84 L146 158 Q100 174 54 158 Z" fill="#3e8e5a"/>
  <path d="M74 92 L126 92 L134 162 Q100 172 66 162 Z" fill="#f4e3c1"/>
  <path d="M74 92 L100 128 L126 92 L118 88 L100 112 L82 88 Z" fill="#e8cf9f"/>
  <rect x="84" y="132" width="32" height="24" rx="4" fill="#d9b878"/>
  <circle cx="100" cy="140" r="5" fill="#c94f2e"/><circle cx="92" cy="148" r="4" fill="#e8a13a"/><circle cx="108" cy="148" r="4" fill="#7fb069"/>
  <path d="M62 90 Q34 116 40 148 L58 152 Q56 122 72 104 Z" fill="#357a4c"/>
  <path d="M138 90 Q168 108 172 134 L154 142 Q148 118 130 104 Z" fill="#357a4c"/>
  <circle cx="48" cy="152" r="10" fill="#f2c49b"/><circle cx="164" cy="140" r="10" fill="#f2c49b"/>
  <g transform="translate(150 128)"><path d="M4 14 h34 l-5 34 h-24 z" fill="#4a90c2"/><path d="M38 18 l22 -12 l4 8 l-24 12 z" fill="#35709c"/><circle cx="66" cy="8" r="6" fill="#35709c"/><path d="M6 14 q16 -18 32 0" stroke="#35709c" stroke-width="5" fill="none"/><path d="M62 16 q6 14 0 26 M70 18 q8 12 4 24" stroke="#7ec3e8" stroke-width="3" fill="none" stroke-linecap="round"/></g>
  <circle cx="100" cy="62" r="30" fill="#f2c49b"/>
  <path d="M70 58 Q72 26 100 24 Q128 26 130 58 Q118 40 100 42 Q82 40 70 58Z" fill="#7a4a21"/>
  <path d="M126 44 Q146 66 138 96 Q126 84 124 60Z" fill="#7a4a21"/>
  <ellipse cx="100" cy="34" rx="52" ry="12" fill="#e8b64c"/>
  <path d="M72 34 Q76 8 100 8 Q124 8 128 34 Q100 24 72 34Z" fill="#f0c35e"/>
  <rect x="72" y="26" width="56" height="8" fill="#c94f2e"/>
  <circle cx="118" cy="18" r="7" fill="#e86a92"/><circle cx="118" cy="18" r="3" fill="#f7d154"/>
  <circle cx="89" cy="62" r="3.4" fill="#33241a"/><circle cx="111" cy="62" r="3.4" fill="#33241a"/>
  <path d="M84 54 q5 -3 10 0 M106 54 q5 -3 10 0" stroke="#5a3a1e" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path d="M92 76 q8 6 16 0" stroke="#b5654a" stroke-width="3" fill="none" stroke-linecap="round"/>
  <circle cx="80" cy="72" r="5" fill="#f0a58a" opacity=".7"/><circle cx="120" cy="72" r="5" fill="#f0a58a" opacity=".7"/>
  </svg>`;
}

const BODIES = {
  aphid: ['#7fb069', 'M50 78 Q20 60 26 34 Q52 44 58 66Z M150 78 Q180 60 174 34 Q148 44 142 66Z'],
  snail: ['#c98a5a', 'M100 20 a44 44 0 1 1 -30 76 a30 30 0 1 0 44 -34 a17 17 0 1 1 -20 22'],
  sprite: ['#9db38a', 'M40 60 Q10 20 44 12 Q58 38 56 62Z M160 60 Q190 20 156 12 Q142 38 144 62Z'],
  worm: ['#d98cb3', 'M28 110 q24 -34 48 0 q24 -34 48 0 q24 -34 48 0'],
  thrip: ['#e8c95a', 'M52 70 Q8 40 18 8 Q56 26 62 58Z M148 70 Q192 40 182 8 Q144 26 138 58Z'],
  scale: ['#a8763e', 'M34 96 a66 52 0 0 1 132 0 Z'],
  mantis: ['#5da85f', 'M44 96 L18 150 M56 104 L40 158 M156 96 L182 150 M144 104 L160 158'],
  gnat: ['#8a8f98', 'M60 66 Q24 30 34 8 Q66 26 70 56Z M140 66 Q176 30 166 8 Q134 26 130 56Z'],
  mite: ['#bfe3f2', 'M36 96 L10 132 M48 108 L30 148 M164 96 L190 132 M152 108 L170 148'],
  weevil: ['#7a6a9e', 'M100 108 L100 158 M88 112 q12 10 24 0'],
  owl: ['#dfe9f2', 'M38 52 Q6 92 34 140 Q56 104 54 64Z M162 52 Q194 92 166 140 Q144 104 146 64Z'],
  spider: ['#5a5a72', 'M44 84 L6 60 M42 104 L4 104 M48 124 L14 150 M156 84 L194 60 M158 104 L196 104 M152 124 L186 150'],
  mother: ['#8fa876', 'M30 120 Q4 70 40 34 Q60 76 56 116Z M170 120 Q196 70 160 34 Q140 76 144 116Z'],
  locust: ['#b8a13a', 'M50 76 Q4 30 16 2 Q62 34 66 68Z M150 76 Q196 30 184 2 Q138 34 134 68Z M60 130 L34 168 M140 130 L166 168'],
  king: ['#cfe8fa', 'M52 44 L40 6 L74 30 L100 2 L126 30 L160 6 L148 44 Q100 30 52 44Z'],
};
export function pestSVG(body, size = 130, boss = false) {
  const [color, extra] = BODIES[body] || BODIES.aphid;
  const crown = body === 'king' || body === 'scale'
    ? '<path d="M70 34 L78 12 L94 28 L106 10 L118 28 L132 14 L130 36 Q100 26 70 34Z" fill="#f0c35e" stroke="#b8860b"/>' : '';
  const antennae = ['aphid', 'thrip', 'gnat', 'locust', 'mantis', 'mite'].includes(body)
    ? '<path d="M84 40 Q66 14 48 12 M116 40 Q134 14 152 12" stroke="#4a3b2a" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="46" cy="12" r="6" fill="#c94f2e"/><circle cx="154" cy="12" r="6" fill="#c94f2e"/>' : '';
  const wings = ['sprite', 'thrip', 'gnat', 'locust', 'owl'].includes(body)
    ? '<ellipse cx="42" cy="70" rx="34" ry="16" fill="#ffffff88" transform="rotate(-28 42 70)"/><ellipse cx="158" cy="70" rx="34" ry="16" fill="#ffffff88" transform="rotate(28 158 70)"/>' : '';
  return `<svg viewBox="0 0 200 180" width="${size}" height="${size * 0.9}" role="img">
  <ellipse cx="100" cy="166" rx="58" ry="9" fill="#00000022"/>
  ${wings}
  <path d="${extra}" stroke="${color}" stroke-width="9" fill="${body === 'snail' || body === 'scale' ? color : 'none'}" stroke-linecap="round" opacity=".95"/>
  <ellipse cx="100" cy="104" rx="52" ry="48" fill="${color}"/>
  <ellipse cx="100" cy="122" rx="36" ry="30" fill="#ffffff55"/>
  <path d="M58 140 l-16 24 M78 150 l-8 22 M122 150 l8 22 M142 140 l16 24" stroke="#4a3b2a" stroke-width="6" stroke-linecap="round"/>
  <circle cx="100" cy="58" r="34" fill="${color}"/>
  ${antennae}${crown}
  <circle cx="86" cy="56" r="9" fill="#fff"/><circle cx="114" cy="56" r="9" fill="#fff"/>
  <circle cx="88" cy="58" r="4.6" fill="#26201c"/><circle cx="112" cy="58" r="4.6" fill="#26201c"/>
  <path d="M74 42 l18 7 M126 42 l-18 7" stroke="#4a3b2a" stroke-width="4" stroke-linecap="round"/>
  <path d="M88 76 q12 ${boss ? '-8' : '7'} 24 0" stroke="#4a3b2a" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M90 78 l4 9 l5 -9 M106 78 l4 9 l5 -9" fill="#fff"/>
  <circle cx="70" cy="70" r="6" fill="#e86a92" opacity=".55"/><circle cx="130" cy="70" r="6" fill="#e86a92" opacity=".55"/>
  </svg>`;
}

const SPECIES_HUE = {
  sunflower: 46, rose: 340, lavender: 265, mint: 155, pumpkin: 26, orchid: 315,
  frostlily: 210, foxglove: 285, clover: 125, tomato: 4, venus: 330, bluebell: 230,
};
export function plantSVG(species, stage, size = 84) {
  if (!species || stage === 0) {
    return `<svg viewBox="0 0 100 110" width="${size}" height="${size * 1.1}"><path d="M14 96 q36 -14 72 0 l-6 12 h-60z" fill="#6b4423"/><circle cx="34" cy="92" r="4" fill="#8a5a33"/><circle cx="58" cy="88" r="5" fill="#8a5a33"/><circle cx="72" cy="94" r="3.4" fill="#8a5a33"/></svg>`;
  }
  const hue = SPECIES_HUE[species] ?? 120;
  const stemH = [0, 16, 38, 58, 66][stage];
  const top = 96 - stemH;
  let head = '';
  if (stage === 1) head = `<ellipse cx="50" cy="${top}" rx="7" ry="10" fill="hsl(${hue} 60% 45%)"/>`;
  if (stage === 2) head = `<path d="M50 ${top + 8} q-20 -14 -26 -2 q14 12 26 6 q12 6 26 -6 q-6 -12 -26 2Z" fill="#5da85f"/>`;
  if (stage === 3) head = `<path d="M50 ${top - 16} q14 16 0 30 q-14 -14 0 -30Z" fill="hsl(${hue} 75% 62%)"/><path d="M38 ${top + 6} q12 10 24 0 l-4 12 h-16Z" fill="#3e8e5a"/>`;
  if (stage === 4) {
    const petals = Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      const x = 50 + Math.cos(a) * 20, y = top + Math.sin(a) * 20;
      return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="13" ry="8" fill="hsl(${hue} 85% 62%)" transform="rotate(${(a * 180 / Math.PI).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
    }).join('');
    head = `${petals}<circle cx="50" cy="${top}" r="12" fill="#f7d154"/><circle cx="46" cy="${top - 3}" r="2.4" fill="#b8860b"/><circle cx="55" cy="${top + 3}" r="2.4" fill="#b8860b"/><circle cx="50" cy="${top + 6}" r="2" fill="#b8860b"/>`;
  }
  return `<svg viewBox="0 0 100 110" width="${size}" height="${size * 1.1}">
  <path d="M14 96 q36 -14 72 0 l-6 12 h-60z" fill="#6b4423"/>
  <path d="M50 96 Q46 ${96 - stemH / 2} 50 ${top + 6}" stroke="#3e8e5a" stroke-width="5" fill="none" stroke-linecap="round"/>
  ${stage >= 2 ? `<path d="M50 ${top + 26} q-22 -4 -28 -20 q18 -2 28 12Z" fill="#5da85f"/><path d="M50 ${top + 34} q22 -4 28 -20 q-18 -2 -28 12Z" fill="#4c9a52"/>` : ''}
  ${head}</svg>`;
}

export function beeSVG(size = 34) {
  return `<svg viewBox="0 0 60 48" width="${size}" height="${size * 0.8}">
  <ellipse cx="24" cy="12" rx="13" ry="8" fill="#ffffffbb" transform="rotate(-24 24 12)"/>
  <ellipse cx="40" cy="12" rx="13" ry="8" fill="#ffffffbb" transform="rotate(24 40 12)"/>
  <ellipse cx="30" cy="28" rx="20" ry="15" fill="#f7c948"/>
  <path d="M22 15 q-3 13 0 26 M34 14 q-3 14 0 28" stroke="#4a3b2a" stroke-width="6" fill="none"/>
  <circle cx="47" cy="24" r="2.6" fill="#26201c"/>
  <path d="M10 28 l-9 3 l9 4Z" fill="#4a3b2a"/></svg>`;
}

export function companionSVG(who, size = 74) {
  const styles = {
    bram: { skin: '#d99e73', hair: '#cfcfcf', cloth: '#7a5a35', hat: '<ellipse cx="50" cy="26" rx="34" ry="8" fill="#5a7d4a"/><path d="M32 26 q4 -18 18 -18 q14 0 18 18Z" fill="#6b8f57"/>' },
    quill: { skin: '#f2c49b', hair: '#3a2a4a', cloth: '#8e2f6e', hat: '<path d="M66 8 q16 4 12 22 q-12 -6 -14 -18Z" fill="#e8e3f2"/><path d="M70 12 l4 16" stroke="#b8a8d8" stroke-width="2"/>' },
    tamsin: { skin: '#b97a52', hair: '#26201c', cloth: '#e8a13a', hat: '<path d="M22 30 a28 24 0 0 1 56 0 l0 6 h-56Z" fill="#f7e3b0" opacity=".92"/><path d="M22 36 h56" stroke="#d9b878" stroke-width="4"/>' },
    frost: { skin: '#dfe9f2', hair: '#ffffff', cloth: '#4a6fa5', hat: '<path d="M30 24 L36 4 L48 18 L56 2 L64 18 L74 6 L70 26 Q50 16 30 24Z" fill="#bfe3f2"/>' },
  };
  const s = styles[who] || styles.bram;
  return `<svg viewBox="0 0 100 110" width="${size}" height="${size * 1.1}">
  <path d="M18 108 Q22 72 50 70 Q78 72 82 108Z" fill="${s.cloth}"/>
  <circle cx="50" cy="46" r="26" fill="${s.skin}"/>
  <path d="M24 44 Q26 18 50 17 Q74 18 76 44 Q66 28 50 29 Q34 28 24 44Z" fill="${s.hair}"/>
  ${who === 'bram' ? '<path d="M32 56 Q50 92 68 56 Q62 84 50 86 Q38 84 32 56Z" fill="#cfcfcf"/>' : ''}
  ${s.hat}
  <circle cx="41" cy="46" r="3" fill="#26201c"/><circle cx="59" cy="46" r="3" fill="#26201c"/>
  <path d="M43 60 q7 5 14 0" stroke="#8a4a3a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <circle cx="33" cy="55" r="4.4" fill="#f0a58a" opacity=".65"/><circle cx="67" cy="55" r="4.4" fill="#f0a58a" opacity=".65"/>
  </svg>`;
}

export function relicIcon(icon, size = 30) {
  const glyphs = {
    can: '⚱', veil: '◎', book: '▤', heart: '♥', abacus: '⊞', shovel: '⚒',
    sun: '☀', pouch: '◉', gloves: '✦', trowel: '⚒', gauge: '☂',
    crown: '♛', prism: '◆', hive: '⬡',
  };
  return `<span class="relic-glyph" style="font-size:${size * 0.72}px">${glyphs[icon] || '✿'}</span>`;
}
export function seasonWheelSVG(season, size = 104) {
  const names = ['Spring', 'Summer', 'Autumn', 'Winter'];
  const hues = [130, 45, 25, 205];
  const icons = ['❀', '☀', '❧', '❄'];
  const wedges = names.map((n, i) => {
    const a0 = (i * 90 - 45) * Math.PI / 180, a1 = (i * 90 + 45) * Math.PI / 180;
    const x0 = 60 + Math.cos(a0) * 52, y0 = 60 + Math.sin(a0) * 52;
    const x1 = 60 + Math.cos(a1) * 52, y1 = 60 + Math.sin(a1) * 52;
    const mid = i * 90 * Math.PI / 180;
    const tx = 60 + Math.cos(mid) * 36, ty = 60 + Math.sin(mid) * 36;
    const active = i === season;
    return `<path d="M60 60 L${x0.toFixed(1)} ${y0.toFixed(1)} A52 52 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z"
      fill="hsl(${hues[i]} 75% ${active ? 55 : 82}%)" stroke="#fff8ea" stroke-width="2.5"/>
      <text x="${tx.toFixed(1)}" y="${(ty + 6).toFixed(1)}" text-anchor="middle" font-size="17">${icons[i]}</text>`;
  }).join('');
  return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" class="season-wheel">${wedges}
  <circle cx="60" cy="60" r="17" fill="#fff8ea" stroke="#b8860b" stroke-width="2.5"/>
  <text x="60" y="66" text-anchor="middle" font-size="13" font-weight="bold" fill="#6b4423">${esc(names[season].slice(0, 3))}</text></svg>`;
}
export function glasshouseBackdrop(wing = 0) {
  const skies = ['#cdeecf', '#ffe0ec', '#cfe6fb'];
  return `<svg class="backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <rect width="1280" height="720" fill="${skies[wing] || skies[0]}"/>
  <circle cx="1120" cy="90" r="58" fill="#fff3b0"/><circle cx="1120" cy="90" r="86" fill="#fff3b055"/>
  ${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 160} 720 L${640 + (i - 4) * 90} 0" stroke="#ffffff99" stroke-width="7"/>`).join('')}
  ${[120, 250, 390, 540].map((y) => `<path d="M0 ${y} Q640 ${y - 90} 1280 ${y}" stroke="#ffffff88" stroke-width="6" fill="none"/>`).join('')}
  <path d="M0 640 Q220 580 460 636 T920 630 T1280 648 L1280 720 L0 720Z" fill="#7fb069"/>
  <path d="M0 676 Q300 626 640 668 T1280 664 L1280 720 L0 720Z" fill="#5da85f"/>
  ${[60, 180, 1080, 1200].map((x, i) => `<g transform="translate(${x} ${560 + (i % 2) * 40})"><path d="M0 160 Q-8 70 0 0" stroke="#3e8e5a" stroke-width="9" fill="none"/><path d="M0 60 q-52 -8 -66 -48 q44 -4 66 34Z" fill="#4c9a52"/><path d="M0 34 q52 -8 66 -48 q-44 -4 -66 34Z" fill="#5da85f"/><circle cx="0" cy="-8" r="17" fill="${['#e86a92', '#f7c948', '#b388eb', '#ff8c66'][i]}"/><circle cx="0" cy="-8" r="7" fill="#fff3b0"/></g>`).join('')}
  </svg>`;
}
