// Arte vetorial original do Reino dos Dragões. SVG nítido em qualquer resolução.

const X = 'xmlns="http://www.w3.org/2000/svg"';

function shade(hex: string, f: number) {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f)));
  const r = c((n >> 16) & 255), g = c((n >> 8) & 255), b = c(n & 255);
  return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('');
}

const lin = (id: string, a: string, b: string, vertical = true) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;

export function dragonSvg(color = '#ff7a3c') {
  const dk = shade(color, -0.5), md = shade(color, -0.2), lt = shade(color, 0.4);
  return `<svg viewBox="0 0 100 100" ${X}><defs>${lin('dh', lt, md)}</defs>
<path d="M50 6 L57 26 L43 26Z M36 14 L44 30 L30 28Z M64 14 L70 28 L56 30Z" fill="${dk}"/>
<path d="M30 40 C10 34 4 16 8 2 C24 6 38 18 42 34Z" fill="#f4ead2" stroke="${dk}" stroke-width="2"/>
<path d="M70 40 C90 34 96 16 92 2 C76 6 62 18 58 34Z" fill="#f4ead2" stroke="${dk}" stroke-width="2"/>
<path d="M18 52 L8 62 L24 60Z M82 52 L92 62 L76 60Z" fill="${dk}"/>
<path d="M50 24 C70 24 86 36 86 54 C86 66 76 72 68 80 L58 97 L42 97 L32 80 C24 72 14 66 14 54 C14 36 30 24 50 24Z" fill="url(#dh)" stroke="${dk}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M42 70 L46 86 L50 72 L54 86 L58 70" fill="none" stroke="${dk}" stroke-width="2" stroke-linejoin="round"/>
<path d="M45 90 L50 82 L55 90" fill="${lt}" stroke="${dk}" stroke-width="1.5"/>
<path d="M46 94 L48 99 L50 94Z M50 94 L52 99 L54 94Z" fill="#fff"/>
<circle cx="46" cy="77" r="1.6" fill="${dk}"/><circle cx="54" cy="77" r="1.6" fill="${dk}"/>
<path d="M20 46 Q34 38 46 52 Q32 60 20 46Z" fill="#ffe56b" stroke="${dk}" stroke-width="2"/>
<path d="M80 46 Q66 38 54 52 Q68 60 80 46Z" fill="#ffe56b" stroke="${dk}" stroke-width="2"/>
<path d="M34 41 L36 58 L40 44Z M66 41 L64 58 L60 44Z" fill="#1c0a0a"/>
<path d="M16 40 L44 50 M84 40 L56 50" stroke="${dk}" stroke-width="3.5" stroke-linecap="round"/>
</svg>`;
}

const ICONS: Record<string, string> = {
  coin: `<svg viewBox="0 0 100 100" ${X}><defs><radialGradient id="cg" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#fff6b8"/><stop offset=".5" stop-color="#f3bf4b"/><stop offset="1" stop-color="#b9731a"/></radialGradient></defs>
<circle cx="50" cy="50" r="46" fill="#7a430c"/><circle cx="50" cy="50" r="42" fill="url(#cg)"/><circle cx="50" cy="50" r="31" fill="none" stroke="#b9731a" stroke-width="4"/>
<path d="M50 26 L57 42 L74 44 L61 56 L65 73 L50 64 L35 73 L39 56 L26 44 L43 42Z" fill="#c4811f" stroke="#8a4f10" stroke-width="1.5"/></svg>`,
  sword: `<svg viewBox="0 0 100 100" ${X}><defs>${lin('sb', '#ffffff', '#9fb3c4', false)}</defs><g transform="rotate(45 50 50)">
<path d="M50 2 L56 12 L56 62 L44 62 L44 12Z" fill="url(#sb)" stroke="#5d7285" stroke-width="2"/><path d="M50 8 L50 60" stroke="#c7d6e2" stroke-width="2"/>
<rect x="32" y="62" width="36" height="8" rx="4" fill="#f3bf4b" stroke="#8a4f10" stroke-width="2"/><rect x="45" y="70" width="10" height="17" fill="#7a3f1c" stroke="#4a2410" stroke-width="2"/>
<circle cx="50" cy="91" r="6" fill="#f3bf4b" stroke="#8a4f10" stroke-width="2"/></g></svg>`,
  hammer: `<svg viewBox="0 0 100 100" ${X}><defs>${lin('hb', '#d6dde3', '#7d8b96')}</defs><g transform="rotate(-40 50 50)">
<rect x="44" y="22" width="12" height="74" rx="4" fill="#8a4a22" stroke="#4a2410" stroke-width="2"/>
<rect x="18" y="6" width="64" height="30" rx="6" fill="url(#hb)" stroke="#4d5a65" stroke-width="2.5"/><rect x="18" y="6" width="14" height="30" rx="5" fill="#aab6bf"/></g></svg>`,
  shield: `<svg viewBox="0 0 100 100" ${X}><defs>${lin('sh', '#5cc8ff', '#1f5fb0')}</defs>
<path d="M50 5 L88 18 V48 C88 73 70 89 50 96 C30 89 12 73 12 48 V18Z" fill="#f3bf4b" stroke="#8a4f10" stroke-width="3"/>
<path d="M50 13 L80 23 V48 C80 68 66 81 50 88 C34 81 20 68 20 48 V23Z" fill="url(#sh)"/>
<path d="M50 26 L62 46 H38Z M50 70 L38 50 H62Z" fill="#e8f6ff" opacity=".9"/></svg>`,
  bolt: `<svg viewBox="0 0 100 100" ${X}><defs>${lin('bg', '#fff6a8', '#f0a21a')}</defs>
<path d="M60 3 L18 56 H44 L34 97 L84 38 H56Z" fill="url(#bg)" stroke="#a8610c" stroke-width="3" stroke-linejoin="round"/></svg>`,
  egg: `<svg viewBox="0 0 100 100" ${X}><defs><radialGradient id="eg" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="#fff4dd"/><stop offset=".6" stop-color="#7fe0c8"/><stop offset="1" stop-color="#1f8f86"/></radialGradient></defs>
<path d="M50 4 C78 4 90 46 90 64 C90 84 72 96 50 96 C28 96 10 84 10 64 C10 46 22 4 50 4Z" fill="url(#eg)" stroke="#14605c" stroke-width="3"/>
<circle cx="36" cy="58" r="7" fill="#14605c" opacity=".55"/><circle cx="62" cy="44" r="5" fill="#14605c" opacity=".55"/><circle cx="60" cy="72" r="8" fill="#14605c" opacity=".55"/><circle cx="40" cy="30" r="4" fill="#14605c" opacity=".55"/></svg>`,
  gem: `<svg viewBox="0 0 100 100" ${X}><defs>${lin('gm', '#c9f4ff', '#2a8fd6')}</defs>
<path d="M28 14 H72 L94 40 L50 92 L6 40Z" fill="url(#gm)" stroke="#145a8c" stroke-width="3" stroke-linejoin="round"/>
<path d="M6 40 H94 M28 14 L40 40 L50 92 L60 40 L72 14 M40 40 L50 14 L60 40" fill="none" stroke="#e8fbff" stroke-width="2" opacity=".85"/></svg>`,
};

export function iconSvg(name: string, color?: string) {
  if (name === 'dragon') return dragonSvg(color);
  return ICONS[name] ?? ICONS.coin;
}

// Cenários por mundo: [céu topo, céu base, montanha fundo, montanha frente, chão, sol, estrelas]
const SCENES: [string, string, string, string, string, string, boolean][] = [
  ['#58b8f0', '#d6f3ff', '#5b9b6a', '#3d7c53', '#2f7d4f', '#ffe27a', false],
  ['#7cb8e0', '#eaf7ff', '#8fb8d6', '#5f90b8', '#dff0fa', '#ffffff', false],
  ['#7a1f16', '#ff9a4d', '#5a1f1a', '#3a1512', '#2a0f0d', '#ffd27a', false],
  ['#7a6fd6', '#ffd6f0', '#b3a6ee', '#9488dc', '#cfc6f5', '#fff6c9', false],
  ['#150f21', '#4b4358', '#2a2336', '#1c1726', '#120e1b', '#d9d9ff', true],
];

export function sceneSvg(i: number) {
  const [t, b, m1, m2, g, sun, stars] = SCENES[i % 5];
  const st = stars
    ? [[40, 20], [90, 45], [150, 15], [210, 38], [260, 22], [60, 70], [120, 62], [370, 18]]
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`).join('')
    : '';
  return `<svg viewBox="0 0 400 180" preserveAspectRatio="xMidYMid slice" ${X}><defs>${lin('sk', t, b)}<radialGradient id="sg"><stop offset="0" stop-color="${sun}" stop-opacity=".9"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>
<rect width="400" height="180" fill="url(#sk)"/>${st}<circle cx="320" cy="42" r="46" fill="url(#sg)"/><circle cx="320" cy="42" r="17" fill="${sun}"/>
<polygon points="0,132 60,72 110,116 170,56 240,122 300,78 360,120 400,96 400,180 0,180" fill="${m1}"/>
<polygon points="0,152 70,108 130,142 200,102 270,146 340,112 400,142 400,180 0,180" fill="${m2}"/>
<rect y="164" width="400" height="16" fill="${g}"/></svg>`;
}
