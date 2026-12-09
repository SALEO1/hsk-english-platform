/* 小林 (Xiǎo Lín): the app's mascot, a panda wearing a Moroccan red tarbouch.
   MASCOT(mood, size) returns an inline SVG. Moods: happy, cheer, sad, think, wave. */
(() => {
const INK = '#1d1b19', RED = '#c8372d', DARK = '#9e2820';

function eyes(mood) {
  if (mood === 'cheer') // closed, smiling eyes ^ ^
    return `<path d="M64 106 q8 -9 16 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
            <path d="M120 106 q8 -9 16 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const dy = mood === 'think' ? -3 : 0, dx = mood === 'think' ? 3 : 0, r = mood === 'sad' ? 5 : 7;
  const one = (x) => `<circle cx="${x}" cy="105" r="${r + 1}" fill="#fff"/>
    <circle cx="${x + dx}" cy="${106 + dy}" r="${r - 2.5}" fill="${INK}"/>
    <circle cx="${x + dx + 1.5}" cy="${104 + dy}" r="1.6" fill="#fff"/>`;
  return one(72) + one(128) + (mood === 'sad'
    ? `<path d="M62 92 l16 4 M138 92 l-16 4" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
       <path d="M136 116 q4 8 0 11 q-4 -3 0 -11z" fill="#6fb6ff"/>` : '');
}
function mouth(mood) {
  if (mood === 'cheer') return `<path d="M86 136 q14 22 28 0 z" fill="${DARK}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M93 142 q7 7 14 0" fill="#f08b8b"/>`;
  if (mood === 'sad') return `<path d="M89 145 q11 -9 22 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  if (mood === 'think') return `<path d="M92 141 h16" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
  return `<path d="M88 137 q12 12 24 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
}
function arm(mood) {
  if (mood === 'wave') return `<g class="m-wave"><ellipse cx="170" cy="128" rx="13" ry="19" fill="${INK}" transform="rotate(25 170 128)"/></g>`;
  if (mood === 'cheer') return `<ellipse cx="28" cy="128" rx="12" ry="18" fill="${INK}" transform="rotate(-30 28 128)"/><ellipse cx="172" cy="128" rx="12" ry="18" fill="${INK}" transform="rotate(30 172 128)"/>`;
  if (mood === 'think') return `<ellipse cx="148" cy="160" rx="12" ry="16" fill="${INK}" transform="rotate(-20 148 160)"/>`;
  return '';
}

window.MASCOT = (mood = 'happy', size = 120) => `
<svg class="mascot m-${mood}" width="${size}" height="${size}" viewBox="0 0 200 200" role="img" aria-label="小林">
  <g class="m-body">
    <circle cx="52" cy="66" r="23" fill="${INK}"/><circle cx="148" cy="66" r="23" fill="${INK}"/>
    <circle cx="52" cy="66" r="10" fill="#5a5450"/><circle cx="148" cy="66" r="10" fill="#5a5450"/>
    <ellipse cx="100" cy="114" rx="72" ry="64" fill="#fff" stroke="${INK}" stroke-width="5"/>
    <ellipse cx="72" cy="106" rx="17" ry="22" fill="${INK}" transform="rotate(-22 72 106)"/>
    <ellipse cx="128" cy="106" rx="17" ry="22" fill="${INK}" transform="rotate(22 128 106)"/>
    ${eyes(mood)}
    <ellipse cx="100" cy="127" rx="9" ry="6" fill="${INK}"/>
    ${mouth(mood)}
    ${arm(mood)}
    <circle cx="56" cy="136" r="9" fill="#ff8f8f" opacity=".45"/><circle cx="144" cy="136" r="9" fill="#ff8f8f" opacity=".45"/>
    <path d="M70 60 L130 60 L122 18 L78 18 Z" fill="${RED}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M71 52 L129 52" stroke="${DARK}" stroke-width="5"/>
    <ellipse cx="100" cy="18" rx="22" ry="5" fill="${DARK}" stroke="${INK}" stroke-width="3"/>
    <path class="m-tassel" d="M100 18 Q122 14 130 34 L131 50" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path d="M127 46 h8 l2 12 h-12 z" fill="${INK}"/>
  </g>
</svg>`;

window.MASCOT_NAME = '小林';
})();
