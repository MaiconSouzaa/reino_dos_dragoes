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
  ['#2fd0c0', '#e6fff9', '#2aa89a', '#1b7f78', '#bff5ee', '#fff2b0', false],
];

export function sceneSvg(i: number) {
  const [t, b, m1, m2, g, sun, stars] = SCENES[i % SCENES.length];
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

// ---------- Construções (crescem com o nível) ----------
// [parede, telhado, detalhe] por mundo
const WALLS: [string, string, string][] = [
  ['#e8c88a', '#c4553a', '#7a4a22'],
  ['#d9e6ef', '#4f7fa8', '#7d95a8'],
  ['#8a3a2a', '#2a1512', '#ff9a4d'],
  ['#f1e6ff', '#8a78d8', '#d6a8ff'],
  ['#5e5470', '#2a2336', '#9a8fb5'],
  ['#d8f7f2', '#1f9e9a', '#7fe6dc'],
];

export function buildingSvg(kind: number, world: number, level: number) {
  const [wall, roof, det] = WALLS[world % WALLS.length];
  const wd = shade(wall, -0.3), rd = shade(roof, -0.35);
  const gold = level >= 5;
  const flag = level >= 3 ? `<path d="M50 4 V24" stroke="#4a2410" stroke-width="2"/><path d="M50 4 L66 10 L50 16Z" fill="${gold ? '#f3bf4b' : '#e5595b'}"/>` : '';
  const glow = gold ? `<circle cx="50" cy="55" r="46" fill="#f3bf4b" opacity=".22"/>` : '';
  const win = (x: number, y: number) => `<rect x="${x}" y="${y}" width="10" height="12" rx="2" fill="${level >= 2 ? '#ffe27a' : '#3a4a58'}" stroke="${wd}" stroke-width="1.5"/>`;
  if (level === 0) {
    return `<svg viewBox="0 0 100 100" ${X}><path d="M14 92 H86" stroke="#6b4a2a" stroke-width="4"/>
<path d="M24 92 V52 M50 92 V40 M76 92 V56" stroke="#8a5a30" stroke-width="5" stroke-linecap="round"/>
<path d="M20 62 H80 M24 78 H78" stroke="#c4a06a" stroke-width="4" stroke-linecap="round"/>
<rect x="30" y="82" width="14" height="10" fill="#9a9a9a"/><rect x="58" y="84" width="16" height="8" fill="#b0b0b0"/>
<path d="M38 40 L50 26 L62 40Z" fill="#f3bf4b" stroke="#a8610c" stroke-width="2"/></svg>`;
  }
  let body = '';
  if (kind === 0) {
    body = `<polygon points="78,48 90,42 90,86 78,92" fill="${wd}" stroke="${wd}" stroke-width="1.5" stroke-linejoin="round"/><polygon points="50,20 62,14 98,46 86,52" fill="${rd}"/><rect x="22" y="48" width="4" height="44" fill="#fff" opacity=".22"/>
<rect x="22" y="48" width="56" height="44" fill="${wall}" stroke="${wd}" stroke-width="2.5"/>
<path d="M14 52 L50 20 L86 52Z" fill="${roof}" stroke="${rd}" stroke-width="2.5" stroke-linejoin="round"/>
<rect x="43" y="66" width="14" height="26" rx="7" fill="${det}" stroke="${wd}" stroke-width="2"/>${win(28, 58)}${win(62, 58)}
${level >= 4 ? `<rect x="62" y="22" width="9" height="18" fill="${wd}"/>` : ''}`;
  } else if (kind === 1) {
    body = `<polygon points="84,52 94,46 94,86 84,92" fill="${wd}" stroke="${wd}" stroke-width="1.5" stroke-linejoin="round"/><polygon points="78,32 88,27 98,50 90,54" fill="${rd}"/><rect x="16" y="52" width="4" height="40" fill="#fff" opacity=".22"/>
<rect x="16" y="52" width="68" height="40" fill="${wall}" stroke="${wd}" stroke-width="2.5"/>
<path d="M10 54 L22 32 H78 L90 54Z" fill="${roof}" stroke="${rd}" stroke-width="2.5" stroke-linejoin="round"/>
<rect x="64" y="12" width="12" height="24" fill="${wd}" stroke="${rd}" stroke-width="2"/><circle cx="70" cy="8" r="${3 + level}" fill="#ffffff" opacity=".55"/>
<rect x="24" y="62" width="26" height="30" fill="#3a2a22" stroke="${wd}" stroke-width="2"/><path d="M58 86 H78 L74 78 H62Z" fill="#6d7a86" stroke="#2f3a44" stroke-width="2"/>
${level >= 3 ? `<circle cx="37" cy="76" r="5" fill="#ff9a4d"/>` : ''}`;
  } else if (kind === 2) {
    body = `<rect x="0" y="80" width="100" height="20" fill="#3a8fd6" opacity=".85"/><polygon points="6,76 94,76 94,84 6,84" fill="${wd}"/><rect x="6" y="52" width="88" height="3" fill="#fff" opacity=".3"/>
<path d="M6 76 H94 V62 H80 C80 40 20 40 20 62 H6Z" fill="${wall}" stroke="${wd}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M30 62 C30 50 70 50 70 62" fill="none" stroke="${wd}" stroke-width="2.5"/>
<rect x="6" y="52" width="88" height="10" rx="3" fill="${det}" stroke="${wd}" stroke-width="2"/>
<path d="M14 52 V40 M34 52 V40 M66 52 V40 M86 52 V40" stroke="${wd}" stroke-width="4" stroke-linecap="round"/>`;
  } else if (kind === 3) {
    body = `<polygon points="66,36 76,31 76,86 66,92" fill="${wd}" stroke="${wd}" stroke-width="1.5" stroke-linejoin="round"/><polygon points="50,6 57,3 80,35 70,40" fill="${rd}"/><rect x="34" y="36" width="4" height="56" fill="#fff" opacity=".22"/>
<rect x="34" y="36" width="32" height="56" fill="${wall}" stroke="${wd}" stroke-width="2.5"/>
<path d="M30 40 L50 6 L70 40Z" fill="${roof}" stroke="${rd}" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M28 36 H72 V44 H28Z" fill="${wd}"/><rect x="44" y="52" width="12" height="16" rx="6" fill="${level >= 2 ? '#ffe27a' : '#3a4a58'}" stroke="${wd}" stroke-width="2"/>
<rect x="43" y="74" width="14" height="18" rx="7" fill="${det}" stroke="${wd}" stroke-width="2"/>
${level >= 4 ? `<rect x="20" y="62" width="14" height="30" fill="${wall}" stroke="${wd}" stroke-width="2.5"/><rect x="66" y="62" width="14" height="30" fill="${wall}" stroke="${wd}" stroke-width="2.5"/>` : ''}`;
  } else {
    body = `<polygon points="86,50 96,44 96,86 86,92" fill="${wd}" stroke="${wd}" stroke-width="1.5" stroke-linejoin="round"/><polygon points="50,22 58,17 98,47 92,52" fill="${rd}"/><rect x="14" y="50" width="4" height="42" fill="#fff" opacity=".22"/>
<rect x="14" y="50" width="72" height="42" fill="${wall}" stroke="${wd}" stroke-width="2.5"/>
<path d="M8 52 L50 22 L92 52Z" fill="${roof}" stroke="${rd}" stroke-width="2.5" stroke-linejoin="round"/>
<rect x="34" y="62" width="32" height="30" fill="${det}" stroke="${wd}" stroke-width="2"/><path d="M34 62 L66 92 M66 62 L34 92" stroke="${wd}" stroke-width="2.5"/>
<circle cx="50" cy="42" r="5" fill="#f4ead2" stroke="${wd}" stroke-width="1.5"/>`;
  }
  return `<svg viewBox="0 0 100 100" ${X}><ellipse cx="54" cy="95" rx="44" ry="6" fill="#000" opacity=".3"/>${glow}${body}${flag}</svg>`;
}

// ---------- Bichos ----------
export function petSvg(id: string) {
  if (id === 'lobo') return `<svg viewBox="0 0 100 100" ${X}><path d="M14 8 L38 30 H62 L86 8 L90 44 C90 70 74 90 50 92 C26 90 10 70 10 44Z" fill="#8c98a4" stroke="#3a4450" stroke-width="3" stroke-linejoin="round"/>
<path d="M34 62 C34 82 66 82 66 62 C66 52 34 52 34 62Z" fill="#dfe6ec"/><ellipse cx="50" cy="66" rx="7" ry="5" fill="#222"/>
<ellipse cx="34" cy="46" rx="5" ry="4" fill="#ffd34a"/><ellipse cx="66" cy="46" rx="5" ry="4" fill="#ffd34a"/><circle cx="34" cy="46" r="1.8" fill="#111"/><circle cx="66" cy="46" r="1.8" fill="#111"/></svg>`;
  if (id === 'coruja') return `<svg viewBox="0 0 100 100" ${X}><path d="M16 14 L34 26 H66 L84 14 L90 52 C90 78 72 94 50 94 C28 94 10 78 10 52Z" fill="#a9825a" stroke="#4d3520" stroke-width="3" stroke-linejoin="round"/>
<circle cx="34" cy="48" r="15" fill="#f4ead2" stroke="#4d3520" stroke-width="2.5"/><circle cx="66" cy="48" r="15" fill="#f4ead2" stroke="#4d3520" stroke-width="2.5"/>
<circle cx="34" cy="48" r="7" fill="#1c1208"/><circle cx="66" cy="48" r="7" fill="#1c1208"/><circle cx="36" cy="46" r="2" fill="#fff"/><circle cx="68" cy="46" r="2" fill="#fff"/>
<path d="M44 58 L50 74 L56 58Z" fill="#f3bf4b" stroke="#a8610c" stroke-width="2"/></svg>`;
  if (id === 'urso') return `<svg viewBox="0 0 100 100" ${X}><circle cx="20" cy="22" r="13" fill="#7a4a28" stroke="#3a2210" stroke-width="3"/><circle cx="80" cy="22" r="13" fill="#7a4a28" stroke="#3a2210" stroke-width="3"/>
<ellipse cx="50" cy="56" rx="38" ry="36" fill="#8d5a32" stroke="#3a2210" stroke-width="3"/><ellipse cx="50" cy="68" rx="18" ry="14" fill="#e3c398"/>
<ellipse cx="50" cy="62" rx="7" ry="5" fill="#222"/><circle cx="34" cy="46" r="4" fill="#111"/><circle cx="66" cy="46" r="4" fill="#111"/><path d="M50 67 V74 M42 76 Q50 82 58 76" stroke="#222" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`;
  return `<svg viewBox="0 0 100 100" ${X}><path d="M10 6 L36 30 H64 L90 6 L92 46 C92 72 74 92 50 94 C26 92 8 72 8 46Z" fill="#f08a3c" stroke="#7a3a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M22 60 C34 54 66 54 78 60 C72 84 28 84 22 60Z" fill="#fff4e6"/><ellipse cx="50" cy="72" rx="6" ry="4.5" fill="#222"/>
<ellipse cx="34" cy="46" rx="4.5" ry="5" fill="#111"/><ellipse cx="66" cy="46" rx="4.5" ry="5" fill="#111"/><circle cx="35.5" cy="44" r="1.5" fill="#fff"/><circle cx="67.5" cy="44" r="1.5" fill="#fff"/></svg>`;
}

export const crosshairSvg = `<svg viewBox="0 0 100 100" ${X}><circle cx="50" cy="50" r="30" fill="#ff3b30" fill-opacity=".18" stroke="#fff" stroke-width="6"/><circle cx="50" cy="50" r="30" fill="none" stroke="#ff3b30" stroke-width="2.5"/><path d="M50 6 V34 M50 66 V94 M6 50 H34 M66 50 H94" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="50" r="4" fill="#ff3b30"/></svg>`;

export function bossSvg(i: number) {
  if (i === 0) return `<svg viewBox="0 0 100 100" ${X}><path d="M10 92 C4 60 24 30 50 30 C76 30 96 60 90 92Z" fill="#5fd36a" stroke="#1f7a2c" stroke-width="3"/><ellipse cx="38" cy="62" rx="7" ry="9" fill="#fff"/><ellipse cx="62" cy="62" rx="7" ry="9" fill="#fff"/><circle cx="39" cy="64" r="4" fill="#111"/><circle cx="61" cy="64" r="4" fill="#111"/><path d="M38 78 Q50 88 62 78" stroke="#1f7a2c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M34 22 L50 8 L66 22 L58 32 H42Z" fill="#f3bf4b" stroke="#a8610c" stroke-width="2"/></svg>`;
  if (i === 1) return `<svg viewBox="0 0 100 100" ${X}><path d="M2 40 L26 50 L24 30Z M98 40 L74 50 L76 30Z" fill="#7bb34a" stroke="#365f1a" stroke-width="2.5"/><ellipse cx="50" cy="56" rx="30" ry="34" fill="#8fc65a" stroke="#365f1a" stroke-width="3"/><path d="M20 36 Q50 18 80 36 L80 46 H20Z" fill="#c4553a" stroke="#6a2a18" stroke-width="2.5"/><circle cx="38" cy="58" r="6" fill="#ffe27a" stroke="#365f1a" stroke-width="2"/><circle cx="62" cy="58" r="6" fill="#ffe27a" stroke="#365f1a" stroke-width="2"/><rect x="36" y="56" width="4" height="9" fill="#111"/><rect x="60" y="56" width="4" height="9" fill="#111"/><path d="M34 78 Q50 90 66 78 L62 74 H38Z" fill="#fff" stroke="#365f1a" stroke-width="2"/></svg>`;
  if (i === 2) return `<svg viewBox="0 0 100 100" ${X}><rect x="22" y="14" width="56" height="34" rx="6" fill="#9aa4ad" stroke="#4a545d" stroke-width="3"/><rect x="12" y="48" width="76" height="40" rx="8" fill="#838e98" stroke="#4a545d" stroke-width="3"/><rect x="2" y="50" width="16" height="36" rx="6" fill="#9aa4ad" stroke="#4a545d" stroke-width="3"/><rect x="82" y="50" width="16" height="36" rx="6" fill="#9aa4ad" stroke="#4a545d" stroke-width="3"/><rect x="32" y="26" width="12" height="8" fill="#ff7a3c"/><rect x="56" y="26" width="12" height="8" fill="#ff7a3c"/><path d="M30 60 L44 66 M70 60 L56 70" stroke="#4a545d" stroke-width="3"/></svg>`;
  if (i === 3) return dragonSvg('#2fb1a6');
  return `<svg viewBox="0 0 100 100" ${X}><defs><radialGradient id="lg" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#d6a8ff" stop-opacity=".9"/><stop offset="1" stop-color="#d6a8ff" stop-opacity="0"/></radialGradient></defs><circle cx="50" cy="52" r="48" fill="url(#lg)"/><path d="M30 28 L38 10 L50 22 L62 10 L70 28Z" fill="#f3bf4b" stroke="#a8610c" stroke-width="2.5"/><path d="M50 26 C74 26 84 44 80 62 C78 72 70 76 68 84 H32 C30 76 22 72 20 62 C16 44 26 26 50 26Z" fill="#f4efe4" stroke="#4a4560" stroke-width="3"/><ellipse cx="38" cy="54" rx="9" ry="11" fill="#2a1f3d"/><ellipse cx="62" cy="54" rx="9" ry="11" fill="#2a1f3d"/><circle cx="38" cy="56" r="3" fill="#b06cff"/><circle cx="62" cy="56" r="3" fill="#b06cff"/><path d="M46 68 L50 62 L54 68Z" fill="#2a1f3d"/><path d="M38 84 V92 M46 84 V92 M54 84 V92 M62 84 V92" stroke="#4a4560" stroke-width="3"/></svg>`;
}

// Arte de abertura (retrato 400x800): céu noturno, lua, montanhas e castelo
export function introSvg() {
  const stars = Array.from({ length: 46 }, (_, i) => {
    const x = (i * 83) % 400, y = (i * 137) % 430, r = 0.8 + (i % 3) * 0.6;
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${0.5 + (i % 4) * 0.12}"/>`;
  }).join('');
  const win = [[196, 560], [214, 560], [196, 580], [214, 580], [60, 612], [338, 604]]
    .map(([x, y]) => `<rect x="${x}" y="${y}" width="6" height="9" rx="1.5" fill="#ffd36a"/>`).join('');
  return `<svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" ${X}><defs>
<linearGradient id="is" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12062b"/><stop offset=".55" stop-color="#4a1d6e"/><stop offset=".82" stop-color="#d9583a"/><stop offset="1" stop-color="#ffb35c"/></linearGradient>
<radialGradient id="im"><stop offset="0" stop-color="#fff6d6"/><stop offset=".55" stop-color="#ffe9a8" stop-opacity=".35"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient></defs>
<rect width="400" height="800" fill="url(#is)"/>${stars}
<circle cx="300" cy="150" r="90" fill="url(#im)"/><circle cx="300" cy="150" r="34" fill="#fff4cf"/><circle cx="289" cy="141" r="6" fill="#efe0b0"/><circle cx="312" cy="160" r="4" fill="#efe0b0"/>
<polygon points="0,560 70,470 120,530 190,440 260,520 330,455 400,520 400,800 0,800" fill="#2c1346"/>
<polygon points="0,610 90,540 150,590 230,520 310,590 370,545 400,570 400,800 0,800" fill="#1d0c33"/>
<g fill="#120726"><rect x="176" y="540" width="62" height="90"/><polygon points="170,544 207,498 244,544"/><rect x="146" y="574" width="26" height="56"/><polygon points="142,578 159,548 176,578"/><rect x="242" y="580" width="24" height="50"/><polygon points="238,584 254,556 270,584"/><rect x="40" y="600" width="40" height="40"/><polygon points="36,604 60,576 84,604"/><rect x="320" y="592" width="36" height="48"/><polygon points="316,596 338,566 360,596"/></g>${win}
<rect y="630" width="400" height="170" fill="#0d0520"/></svg>`;
}

// Ícones do aplicativo (1024x1024): "full" para o ícone comum, "fg" para a camada do ícone adaptável
export function appIconSvg(kind: 'full' | 'fg') {
  const bg = kind === 'full'
    ? `<defs><linearGradient id="ab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b1250"/><stop offset=".6" stop-color="#6a2a78"/><stop offset="1" stop-color="#e8683a"/></linearGradient></defs><rect width="1024" height="1024" fill="url(#ab)"/>`
    : '';
  const stars = kind === 'full'
    ? [[140, 150], [880, 200], [220, 360], [820, 380], [500, 90], [110, 640], [930, 650]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#fff" opacity=".8"/>`).join('')
    : '';
  const glow = `<defs><radialGradient id="ag"><stop offset="0" stop-color="#ffb35c" stop-opacity=".9"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></radialGradient></defs><circle cx="512" cy="520" r="330" fill="url(#ag)"/>`;
  const d = dragonSvg('#ff4d12').replace('<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">', '<g transform="translate(212 212) scale(6)">').replace('</svg>', '</g>');
  return `<svg viewBox="0 0 1024 1024" ${X}>${bg}${stars}${glow}${d}</svg>`;
}

// Fundo do jogo: degradê noturno com estrelas discretas
export function bgSvg() {
  const st = Array.from({ length: 36 }, (_, i) => `<circle cx="${(i * 97) % 400}" cy="${(i * 211) % 800}" r="${0.7 + (i % 3) * 0.5}" fill="#fff" opacity="${0.15 + (i % 4) * 0.06}"/>`).join('');
  return `<svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" ${X}><defs><linearGradient id="bgg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0f33"/><stop offset=".5" stop-color="#12202e"/><stop offset="1" stop-color="#0d1a1f"/></linearGradient></defs><rect width="400" height="800" fill="url(#bgg)"/>${st}</svg>`;
}

// Botão redondo de girar, com brilho
export function spinBtnSvg() {
  return `<svg viewBox="0 0 200 200" ${X}><defs><radialGradient id="sb1" cx="38%" cy="28%" r="80%"><stop offset="0" stop-color="#ff8a6b"/><stop offset=".55" stop-color="#e5483b"/><stop offset="1" stop-color="#9c1d14"/></radialGradient></defs>
<circle cx="100" cy="106" r="92" fill="#5a0f0a"/><circle cx="100" cy="100" r="92" fill="#ffd0c4"/><circle cx="100" cy="100" r="84" fill="url(#sb1)"/>
<path d="M34 78 C48 38 92 22 132 32" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".45"/><ellipse cx="100" cy="164" rx="46" ry="9" fill="#7a140c" opacity=".35"/></svg>`;
}
