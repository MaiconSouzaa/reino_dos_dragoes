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
  const u = color.slice(1);
  const dk = shade(color, -0.62), md = shade(color, -0.3), lt = shade(color, 0.32), hl = shade(color, 0.72);
  const wing = (m: boolean) => {
    const g = m ? 'transform="translate(100 0) scale(-1 1)"' : '';
    return `<g ${g}><path d="M36 52 L5 3 Q16 22 2 30 Q15 40 10 58 Q24 62 36 58Z" fill="url(#dw${u})" stroke="${dk}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M36 52 L5 3 M36 54 L2 30 M36 56 L10 58" stroke="${md}" stroke-width="2.2" stroke-linecap="round" fill="none"/>
<path d="M20 28 Q24 34 30 38 M14 42 Q22 46 28 50" stroke="${dk}" stroke-width=".8" fill="none" opacity=".6"/>
<path d="M36 52 L5 3" stroke="${hl}" stroke-width=".8" opacity=".5" fill="none"/></g>`;
  };
  const horn = (m: boolean) => {
    const g = m ? 'transform="translate(100 0) scale(-1 1)"' : '';
    return `<g ${g}><path d="M42 30 C30 28 22 16 17 1 C30 5 40 13 48 27Z" fill="url(#dn${u})" stroke="${dk}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M24 12 L32 14 M29 19 L37 20 M34 25 L41 25" stroke="#8a6a3a" stroke-width="1" opacity=".7"/></g>`;
  };
  const eye = (m: boolean) => {
    const g = m ? 'transform="translate(100 0) scale(-1 1)"' : '';
    return `<g ${g}><path d="M21 49 Q33 39 47 52 Q33 58 21 49Z" fill="url(#de${u})" stroke="${dk}" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="36" cy="50" rx="1.7" ry="5.2" fill="#100404" transform="rotate(22 36 50)"/><circle cx="32.5" cy="47" r="1.3" fill="#fff" opacity=".9"/>
<path d="M17 42 Q32 36 49 49" fill="none" stroke="${dk}" stroke-width="4" stroke-linecap="round"/></g>`;
  };
  let scales = '';
  for (let y = 30, r = 0; y < 72; y += 5, r++) for (let x = 20 + (r % 2) * 3; x < 80; x += 6) scales += `M${x} ${y} q3 -3 6 0 `;
  const head = 'M50 24 C70 24 86 36 86 54 C86 66 76 72 68 80 L58 97 L42 97 L32 80 C24 72 14 66 14 54 C14 36 30 24 50 24Z';
  return `<svg viewBox="0 0 100 100" ${X}><defs>
<radialGradient id="dh${u}" cx="50%" cy="30%" r="78%"><stop offset="0" stop-color="${hl}"/><stop offset=".3" stop-color="${lt}"/><stop offset=".65" stop-color="${color}"/><stop offset="1" stop-color="${dk}"/></radialGradient>
<linearGradient id="dw${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${md}"/><stop offset="1" stop-color="${dk}"/></linearGradient>
<linearGradient id="dn${u}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#5a3f20"/><stop offset=".5" stop-color="#e9dcb4"/><stop offset="1" stop-color="#fffbe8"/></linearGradient>
<radialGradient id="de${u}" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#fffbd0"/><stop offset=".45" stop-color="#ffd23a"/><stop offset="1" stop-color="#e8500a"/></radialGradient>
<linearGradient id="dm${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hl}" stop-opacity=".9"/><stop offset="1" stop-color="${lt}" stop-opacity=".2"/></linearGradient>
<clipPath id="dc${u}"><path d="${head}"/></clipPath></defs>
<ellipse cx="50" cy="97" rx="30" ry="3" fill="#000" opacity=".28"/>
${wing(false)}${wing(true)}
<path d="M50 3 L57 25 L43 25Z M36 12 L45 29 L31 27Z M64 12 L69 27 L55 29Z" fill="${dk}" stroke="#000" stroke-width=".6" stroke-linejoin="round"/>
${horn(false)}${horn(true)}
<path d="M16 54 L6 64 L24 62Z M84 54 L94 64 L76 62Z" fill="${dk}" stroke="#000" stroke-width=".6"/>
<path d="${head}" fill="url(#dh${u})" stroke="${dk}" stroke-width="2.2" stroke-linejoin="round"/>
<g clip-path="url(#dc${u})"><path d="${scales}" fill="none" stroke="${dk}" stroke-width=".7" opacity=".35"/>
<path d="M38 64 C38 58 62 58 62 64 L58 98 L42 98Z" fill="url(#dm${u})"/>
<ellipse cx="50" cy="34" rx="15" ry="5" fill="#fff" opacity=".22"/>
<path d="M14 54 C14 36 30 24 50 24" fill="none" stroke="#fff" stroke-width="1.5" opacity=".3"/></g>
<path d="M40 40 L44 56 L48 42Z M60 40 L56 56 L52 42Z" fill="${md}" opacity=".7"/>
<ellipse cx="45.5" cy="74" rx="2" ry="2.6" fill="#1a0505"/><ellipse cx="54.5" cy="74" rx="2" ry="2.6" fill="#1a0505"/>
<ellipse cx="45.5" cy="75" rx="1" ry="1.2" fill="#ff7a1a" opacity=".8"/><ellipse cx="54.5" cy="75" rx="1" ry="1.2" fill="#ff7a1a" opacity=".8"/>
<path d="M41 86 Q50 92 59 86" fill="#2a0606" stroke="${dk}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M43 86 L45 95 L47 88Z M57 86 L55 95 L53 88Z M48 89 L49.5 94 L51 89Z" fill="#fffdf0" stroke="#bbb" stroke-width=".4"/>
${eye(false)}${eye(true)}
<path d="M30 62 L34 70 L37 62Z M70 62 L66 70 L63 62Z" fill="${md}" stroke="${dk}" stroke-width="1"/>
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
  ['#f2a84a', '#ffe6a8', '#d99a4a', '#b87430', '#c8923a', '#fff2b0', false],
  ['#2f4a3a', '#8fb08a', '#2f4a36', '#223a2a', '#3a5a3a', '#d8f0a8', false],
  ['#1a6ab0', '#aee8ff', '#2a8ab0', '#1a6a90', '#2a7ab0', '#fff6c9', false],
  ['#8a6adc', '#ffd6f0', '#c8b8f0', '#a898e0', '#e8e0ff', '#ffffff', false],
  ['#2a1a5a', '#a86ad0', '#3a2a6a', '#2a1a4a', '#1a3a2a', '#e8c8ff', true],
  ['#0f2a5a', '#bfe0ff', '#dcecff', '#b0d0ec', '#f4faff', '#fff6c9', false],
  ['#0a1a3a', '#3ad0a0', '#1a4a6a', '#123a58', '#2a8a9a', '#c8fff0', true],
  ['#05030f', '#3a1a6a', '#2a1a5a', '#1a1040', '#120a2a', '#ffe9a8', true],
  ['#1a4a9a', '#cfe9ff', '#a0d0f0', '#6aa0d8', '#e8f6ff', '#fff6c9', false],
  ['#1a0a3a', '#ff9ae0', '#6a2a9a', '#3a1a6a', '#c08aff', '#ffe9ff', true],
  ['#2a0a0a', '#ff6a2a', '#4a1a10', '#2a0a08', '#6a2a18', '#ffd28a', true],
  ['#1a4a1a', '#a8e068', '#2a6a2a', '#1a4a1a', '#2f7a2a', '#fff2a0', false],
];

export function sceneSvg(i: number) {
  const [t, b, m1, m2, g, sun, stars] = SCENES[i % SCENES.length];
  const k = i % SCENES.length;
  const st = stars
    ? [[40, 20], [90, 45], [150, 15], [210, 38], [260, 22], [60, 70], [120, 62], [370, 18], [180, 70], [340, 60]]
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`).join('')
    : '';
  const cloud = (x: number, y: number, s2: number) => stars ? '' : `<g opacity=".8" transform="translate(${x} ${y}) scale(${s2})"><ellipse cx="0" cy="0" rx="26" ry="8" fill="#fff"/><ellipse cx="-12" cy="-6" rx="14" ry="8" fill="#fff"/><ellipse cx="10" cy="-8" rx="16" ry="9" fill="#fff"/></g>`;
  const snow = k === 1 || k === 3 || k === 5 || k === 0 || k === 11
    ? '<polygon points="170,56 154,76 164,72 172,80 180,72 190,76" fill="#fff" opacity=".9"/><polygon points="300,78 288,94 296,90 302,96 310,90 316,94" fill="#fff" opacity=".85"/><polygon points="60,72 48,88 56,84 62,90 70,84 74,88" fill="#fff" opacity=".8"/>'
    : '';
  const lava = k === 2 ? '<path d="M170 56 L176 90 L164 110Z M300 78 L304 110 L292 120Z" fill="#ff7a1a" opacity=".85"/><circle cx="170" cy="50" r="8" fill="#ff7a1a" opacity=".35"/>' : '';
  const tree = (x: number, h: number) => k === 11
    ? `<polygon points="${x},${164 - h} ${x - h * 0.3},${164} ${x + h * 0.3},164" fill="#1f6a3a"/><polygon points="${x},${164 - h} ${x - h * 0.16},${164 - h * 0.55} ${x + h * 0.16},${164 - h * 0.55}" fill="#fff"/><circle cx="${x}" cy="${164 - h * 0.4}" r="1.6" fill="${x % 2 ? '#ff4a4a' : '#ffd23a'}"/>`
    : k === 2 || k === 4
    ? `<path d="M${x} 164 V${164 - h * 0.6}" stroke="${m2}" stroke-width="2"/>`
    : `<polygon points="${x},${164 - h} ${x - h * 0.28},${164} ${x + h * 0.28},164" fill="${m2}"/><polygon points="${x},${164 - h * 0.78} ${x - h * 0.34},${164 - h * 0.2} ${x + h * 0.34},${164 - h * 0.2}" fill="${shade(m2, -0.2)}"/>`;
  const trees = [14, 40, 88, 130, 168, 215, 255, 300, 350, 386].map((x, j) => tree(x, 14 + (j % 3) * 6)).join('');
  return `<svg viewBox="0 0 400 180" preserveAspectRatio="xMidYMid slice" ${X}><defs>${lin('sk', t, b)}<radialGradient id="sg"><stop offset="0" stop-color="${sun}" stop-opacity=".9"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient>${lin('mist', b, b)}<linearGradient id="mi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b}" stop-opacity="0"/><stop offset="1" stop-color="${b}" stop-opacity=".55"/></linearGradient><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(g, 0.15)}"/><stop offset="1" stop-color="${shade(g, -0.4)}"/></linearGradient></defs>
<rect width="400" height="180" fill="url(#sk)"/>${st}<circle cx="320" cy="42" r="46" fill="url(#sg)"/><circle cx="320" cy="42" r="17" fill="${sun}"/>${cloud(70, 34, 1)}${cloud(220, 22, 0.8)}${cloud(350, 80, 0.6)}
<polygon points="0,132 60,72 110,116 170,56 240,122 300,78 360,120 400,96 400,180 0,180" fill="${m1}"/>
<polygon points="60,72 110,116 84,124 56,100" fill="#000" opacity=".16"/><polygon points="170,56 240,122 196,126 160,84" fill="#000" opacity=".18"/><polygon points="300,78 360,120 326,124 292,100" fill="#000" opacity=".16"/>${snow}${lava}${k === 11 ? Array.from({ length: 26 }, (_, j) => `<circle cx="${(j * 67) % 400}" cy="${(j * 41) % 150}" r="${1 + (j % 3) * 0.6}" fill="#fff" opacity=".85"/>`).join('') : ''}
<rect y="100" width="400" height="56" fill="url(#mi)"/>
<polygon points="0,152 70,108 130,142 200,102 270,146 340,112 400,142 400,180 0,180" fill="${m2}"/><polygon points="70,108 130,142 96,150 62,130" fill="#000" opacity=".2"/><polygon points="200,102 270,146 224,152 190,124" fill="#000" opacity=".2"/>
${trees}
<rect y="160" width="400" height="20" fill="url(#gr)"/><path d="M0 162 Q60 156 130 162 T260 162 T400 160" fill="none" stroke="${shade(g, 0.3)}" stroke-width="2" opacity=".6"/></svg>`;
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
  ['#e8c070', '#b86a2a', '#6a3a1a'],
  ['#5a6a4a', '#2a3a22', '#a8c870'],
  ['#a8e0ee', '#2a6a9a', '#ffd27a'],
  ['#f0f0ff', '#6a5ad0', '#ffd6f0'],
  ['#6a4a9a', '#2a1a4a', '#e8a8ff'],
  ['#fff4f0', '#c8323a', '#2a8a3a'],
  ['#c8f0f0', '#2a8a8a', '#7affd0'],
  ['#8a8aa8', '#3a2a7a', '#ffd23a'],
  ['#e8f4ff', '#2a6ad0', '#ffd23a'],
  ['#d0a0ff', '#5a2a9a', '#ff9ae0'],
  ['#5a3a30', '#8a1a10', '#ff8a2a'],
  ['#a88a5a', '#3a6a2a', '#e8d070'],
];

export function buildingSvg(kind: number, world: number, level: number) {
  const [wall, roof, det] = WALLS[world % WALLS.length];
  const uid = `${kind}${world}`;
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
  const WR: Record<number, number[]> = { 0: [22, 48, 56, 44], 1: [16, 52, 68, 40], 3: [34, 36, 32, 56], 4: [14, 50, 72, 42] };
  const RR: Record<number, string> = { 0: 'M14 52 L50 20 L86 52Z', 1: 'M10 54 L22 32 H78 L90 54Z', 3: 'M30 40 L50 6 L70 40Z', 4: 'M8 52 L50 22 L92 52Z' };
  let tex = '';
  if (WR[kind]) {
    const [wx, wy, ww, wh] = WR[kind];
    let ln = '';
    for (let y = wy + 6, r = 0; y < wy + wh; y += 6, r++) {
      ln += `M${wx} ${y} H${wx + ww} `;
      for (let x = wx + 5 + (r % 2) * 6; x < wx + ww; x += 12) ln += `M${x} ${y - 6} V${y} `;
    }
    tex += `<path d="${ln}" stroke="${wd}" stroke-width=".8" opacity=".42" fill="none"/><rect x="${wx}" y="${wy}" width="${ww}" height="8" fill="#000" opacity=".12"/>`;
    let rl = '';
    for (let y = 6; y < 60; y += 4) { rl += `M0 ${y} H100 `; for (let x = 4 + ((y / 4) % 2) * 3; x < 100; x += 6) rl += `M${x} ${y} v4 `; }
    tex += `<clipPath id="rc${uid}"><path d="${RR[kind]}"/></clipPath><g clip-path="url(#rc${uid})"><path d="${rl}" stroke="${rd}" stroke-width=".9" opacity=".5" fill="none"/><path d="${RR[kind]}" fill="url(#rs${uid})"/>${world % WALLS.length === 11 ? `<rect x="0" y="0" width="100" height="${({ 0: 32, 1: 40, 3: 18, 4: 34 } as Record<number, number>)[kind]}" fill="#fff" opacity=".92"/>` : ''}</g>${world % WALLS.length === 11 ? '<circle cx="30" cy="46" r="2.2" fill="#ff4a4a"/><circle cx="50" cy="48" r="2.2" fill="#ffd23a"/><circle cx="70" cy="46" r="2.2" fill="#4ad0ff"/>' : ''}`;
  }
  const lights = level >= 2 && WR[kind] ? `<circle cx="${WR[kind][0] + 12}" cy="${WR[kind][1] + 16}" r="14" fill="#ffd36a" opacity=".07"/><circle cx="${WR[kind][0] + WR[kind][2] - 12}" cy="${WR[kind][1] + 16}" r="14" fill="#ffd36a" opacity=".07"/>` : '';
  const defs = `<defs><linearGradient id="wg${uid}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${shade(wall, 0.18)}"/><stop offset=".55" stop-color="${wall}"/><stop offset="1" stop-color="${shade(wall, -0.22)}"/></linearGradient><linearGradient id="rg${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(roof, 0.22)}"/><stop offset="1" stop-color="${shade(roof, -0.25)}"/></linearGradient><linearGradient id="rs${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient></defs>`;
  const final = (defs + `<ellipse cx="54" cy="95" rx="44" ry="6" fill="#000" opacity=".3"/>${glow}${body}${tex}${lights}${flag}`)
    .split(`fill="${wall}"`).join(`fill="url(#wg${uid})"`).split(`fill="${roof}"`).join(`fill="url(#rg${uid})"`);
  return `<svg viewBox="0 0 100 100" ${X}>${final}</svg>`;
}

// ---------- Bichos ----------
const petEye = (x: number, y: number, r: number, iris: string, id: string) =>
  `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.12}" fill="#fff" stroke="#1a1208" stroke-width="1.2"/>
<circle cx="${x}" cy="${y + 0.5}" r="${r * 0.78}" fill="url(#${id})"/><ellipse cx="${x}" cy="${y + 0.5}" rx="${r * 0.3}" ry="${r * 0.55}" fill="#050505"/>
<circle cx="${x - r * 0.3}" cy="${y - r * 0.35}" r="${r * 0.24}" fill="#fff"/><circle cx="${x + r * 0.28}" cy="${y + r * 0.3}" r="${r * 0.1}" fill="#fff" opacity=".7"/>`;
const irisG = (id: string, a: string, b: string) => `<radialGradient id="${id}" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const furG = (id: string, a: string, b: string, c: string) => `<radialGradient id="${id}" cx="50%" cy="32%" r="78%"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
const tufts = (pts: number[][], col: string) => pts.map(([x, y, dx, dy]) => `<path d="M${x} ${y} l${dx} ${dy}" stroke="${col}" stroke-width="1.3" stroke-linecap="round" opacity=".55"/>`).join('');
const whisk = (c = '#fff') => `<path d="M30 70 L8 64 M30 74 L8 76 M70 70 L92 64 M70 74 L92 76" stroke="${c}" stroke-width="1" opacity=".85" stroke-linecap="round"/>`;

export function petSvg(id: string) {
  if (id === 'filhote') return dragonSvg('#6fd36a');
  const sh = `<ellipse cx="50" cy="96" rx="32" ry="3.5" fill="#000" opacity=".28"/>`;
  const nose = (y: number, c = '#111') => `<ellipse cx="50" cy="${y}" rx="6.5" ry="4.6" fill="${c}" stroke="#000" stroke-width="1"/><ellipse cx="48" cy="${y - 1.6}" rx="2.4" ry="1.2" fill="#fff" opacity=".6"/>`;
  if (id === 'coelho') return `<svg viewBox="0 0 100 100" ${X}><defs>${furG('kf', '#ffffff', '#efe6dc', '#b9aa9a')}${irisG('ki', '#ff9ab0', '#a82a50')}</defs>${sh}
<path d="M26 40 C18 14 24 2 34 4 C44 6 44 28 42 42Z" fill="url(#kf)" stroke="#6a5a4a" stroke-width="2.2"/><path d="M58 42 C56 28 56 6 66 4 C76 2 82 14 74 40Z" fill="url(#kf)" stroke="#6a5a4a" stroke-width="2.2"/>
<path d="M30 36 C26 18 28 10 33 11 C38 12 38 26 38 38Z M62 38 C62 26 62 12 67 11 C72 10 74 18 70 36Z" fill="#ffb3c4"/>
<ellipse cx="50" cy="62" rx="36" ry="32" fill="url(#kf)" stroke="#6a5a4a" stroke-width="2.2"/>
<circle cx="28" cy="68" r="7" fill="#ffb3c4" opacity=".55"/><circle cx="72" cy="68" r="7" fill="#ffb3c4" opacity=".55"/>
${petEye(36, 56, 4.6, 'ki', 'ki')}${petEye(64, 56, 4.6, 'ki', 'ki')}
<path d="M44 68 Q50 63 56 68 Q50 74 44 68Z" fill="#ff8aa6" stroke="#a8405a" stroke-width="1.2"/><path d="M50 71 V76 M44 79 Q50 83 56 79" stroke="#6a5a4a" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<rect x="46" y="78" width="3.6" height="6" rx="1" fill="#fff" stroke="#8a7a6a" stroke-width=".8"/><rect x="50.4" y="78" width="3.6" height="6" rx="1" fill="#fff" stroke="#8a7a6a" stroke-width=".8"/>${whisk('#c9bcae')}</svg>`;
  if (id === 'tartaruga') return `<svg viewBox="0 0 100 100" ${X}><defs>${furG('tf', '#b6e87a', '#5aa83a', '#2a5a1a')}${furG('ts', '#d9b36a', '#8a6a2a', '#4a3410')}${irisG('ti', '#fff6a0', '#6a8a10')}</defs>${sh}
<ellipse cx="50" cy="52" rx="42" ry="34" fill="url(#ts)" stroke="#3a2a0a" stroke-width="2.4"/>
<path d="M50 20 L72 34 L72 60 L50 74 L28 60 L28 34Z" fill="none" stroke="#3a2a0a" stroke-width="2" opacity=".6"/><path d="M50 20 V74 M28 34 L72 60 M72 34 L28 60" stroke="#3a2a0a" stroke-width="1.4" opacity=".4"/>
<ellipse cx="38" cy="38" rx="12" ry="6" fill="#fff" opacity=".18"/>
<ellipse cx="50" cy="76" rx="26" ry="19" fill="url(#tf)" stroke="#1f4a10" stroke-width="2.2"/>
${petEye(40, 72, 4.4, 'ti', 'ti')}${petEye(60, 72, 4.4, 'ti', 'ti')}
<path d="M42 86 Q50 91 58 86" stroke="#1f4a10" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="47" cy="80" r="1" fill="#1f4a10"/><circle cx="53" cy="80" r="1" fill="#1f4a10"/>
<ellipse cx="12" cy="76" rx="9" ry="7" fill="url(#tf)" stroke="#1f4a10" stroke-width="2"/><ellipse cx="88" cy="76" rx="9" ry="7" fill="url(#tf)" stroke="#1f4a10" stroke-width="2"/></svg>`;
  if (id === 'pinguim') return `<svg viewBox="0 0 100 100" ${X}><defs>${furG('pf', '#4a5a6a', '#1c2430', '#05080c')}${furG('pw', '#ffffff', '#f0f4f8', '#c4ccd6')}${irisG('pi', '#9ad8ff', '#1a4a8a')}</defs>${sh}
<path d="M50 8 C74 8 88 28 88 54 C88 78 72 94 50 94 C28 94 12 78 12 54 C12 28 26 8 50 8Z" fill="url(#pf)" stroke="#000" stroke-width="2.2"/>
<path d="M50 40 C70 38 76 58 66 76 C60 88 40 88 34 76 C24 58 30 38 50 40Z" fill="url(#pw)"/>
${petEye(38, 46, 4.6, 'pi', 'pi')}${petEye(62, 46, 4.6, 'pi', 'pi')}
<path d="M42 56 L50 70 L58 56 Q50 52 42 56Z" fill="#ffa31a" stroke="#a85a00" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M18 4 C26 -2 70 -2 82 4 L76 22 C62 16 38 16 24 22Z" fill="#e5322d" stroke="#6a0a0a" stroke-width="2"/><path d="M16 22 C30 14 70 14 84 22 C84 30 16 30 16 22Z" fill="#fff" stroke="#9aa6b2" stroke-width="2"/><circle cx="82" cy="6" r="7" fill="#fff" stroke="#9aa6b2" stroke-width="2"/></svg>`;
  if (id === 'fenix') return `<svg viewBox="0 0 100 100" ${X}><defs>${furG('xf', '#ffe27a', '#ff8a1a', '#b3200a')}${irisG('xi', '#ffffff', '#e0a000')}<linearGradient id="xc" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff3b0a"/><stop offset=".6" stop-color="#ff9a1a"/><stop offset="1" stop-color="#fff2a0"/></linearGradient></defs>${sh}
<path d="M50 2 C56 14 70 14 66 30 C76 20 90 24 82 40 L18 40 C10 24 24 20 34 30 C30 14 44 14 50 2Z" fill="url(#xc)" stroke="#a8300a" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M50 24 C74 24 88 40 88 58 C88 78 72 92 50 92 C28 92 12 78 12 58 C12 40 26 24 50 24Z" fill="url(#xf)" stroke="#7a1a05" stroke-width="2.2"/>
<path d="M22 58 C30 52 40 56 44 62 M78 58 C70 52 60 56 56 62 M30 76 q4 4 8 0 M62 76 q4 4 8 0" fill="none" stroke="#b3200a" stroke-width="1.4" opacity=".5"/>
${petEye(36, 54, 5.2, 'xi', 'xi')}${petEye(64, 54, 5.2, 'xi', 'xi')}
<path d="M42 62 L50 84 L58 62 Q50 58 42 62Z" fill="#ffd23a" stroke="#8a5a00" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
  if (id === 'lobo') return `<svg viewBox="0 0 100 100" ${X}><defs>${furG('lf', '#d8e0e8', '#8c98a4', '#3d4752')}${furG('lm', '#ffffff', '#e6edf3', '#aeb9c4')}${irisG('li', '#fff3a8', '#e0a000')}</defs>${sh}
<path d="M12 6 L40 30 H60 L88 6 L92 44 C92 72 74 92 50 94 C26 92 8 72 8 44Z" fill="url(#lf)" stroke="#262d35" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M17 14 L34 30 L18 40Z M83 14 L66 30 L82 40Z" fill="#3a2f35"/>
<path d="M30 60 C30 88 70 88 70 60 C70 48 30 48 30 60Z" fill="url(#lm)"/>
${tufts([[12, 52, 8, 6], [10, 62, 9, 5], [88, 52, -8, 6], [90, 62, -9, 5], [40, 34, 2, 8], [60, 34, -2, 8]], '#2a323a')}
<path d="M24 44 Q34 36 44 46 M76 44 Q66 36 56 46" stroke="#262d35" stroke-width="3" fill="none" stroke-linecap="round"/>
${petEye(33, 47, 5.2, 'li', 'li')}${petEye(67, 47, 5.2, 'li', 'li')}${nose(65)}
<path d="M50 70 V76 M42 79 Q50 84 58 79" stroke="#222" stroke-width="2" fill="none" stroke-linecap="round"/>${whisk('#e8eef4')}</svg>`;
  if (id === 'coruja') {
    let f = '';
    for (let y = 60, r = 0; y < 90; y += 6, r++) for (let x = 24 + (r % 2) * 4; x < 78; x += 8) f += `M${x} ${y} q4 4 8 0 `;
    return `<svg viewBox="0 0 100 100" ${X}><defs>${furG('cf', '#e0bf8f', '#a9825a', '#4d3520')}${irisG('ci', '#fff7b0', '#e8a200')}<radialGradient id="cd" cx="50%" cy="50%" r="55%"><stop offset="0" stop-color="#fff9ec"/><stop offset="1" stop-color="#d9c29a"/></radialGradient></defs>${sh}
<path d="M14 10 L36 26 H64 L86 10 L92 52 C92 78 74 94 50 94 C26 94 8 78 8 52Z" fill="url(#cf)" stroke="#3a2813" stroke-width="2.2" stroke-linejoin="round"/>
<path d="${f}" fill="none" stroke="#4d3520" stroke-width="1.1" opacity=".45"/>
<circle cx="33" cy="47" r="17" fill="url(#cd)" stroke="#4d3520" stroke-width="2"/><circle cx="67" cy="47" r="17" fill="url(#cd)" stroke="#4d3520" stroke-width="2"/>
<circle cx="33" cy="47" r="11" fill="url(#ci)" stroke="#6a4a10" stroke-width="1.2"/><circle cx="67" cy="47" r="11" fill="url(#ci)" stroke="#6a4a10" stroke-width="1.2"/>
<circle cx="33" cy="47" r="5.5" fill="#050505"/><circle cx="67" cy="47" r="5.5" fill="#050505"/><circle cx="30" cy="43.5" r="2.4" fill="#fff"/><circle cx="64" cy="43.5" r="2.4" fill="#fff"/>
<path d="M43 56 L50 78 L57 56 Q50 52 43 56Z" fill="#f6c24a" stroke="#8a5a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M46 60 L50 70" stroke="#fff" opacity=".5" stroke-width="1.5"/></svg>`;
  }
  if (id === 'tigre') return `<svg viewBox="0 0 100 100" ${X}><defs>${furG('tf', '#ffc27a', '#f2892a', '#a84a10')}${furG('tm', '#ffffff', '#fff0dc', '#d9c0a0')}${irisG('ti', '#d6ff7a', '#4a8a10')}</defs>${sh}
<circle cx="18" cy="24" r="13" fill="url(#tf)" stroke="#4a1e08" stroke-width="2.2"/><circle cx="82" cy="24" r="13" fill="url(#tf)" stroke="#4a1e08" stroke-width="2.2"/><circle cx="18" cy="25" r="6" fill="#fff0dc"/><circle cx="82" cy="25" r="6" fill="#fff0dc"/>
<ellipse cx="50" cy="56" rx="40" ry="37" fill="url(#tf)" stroke="#4a1e08" stroke-width="2.2"/>
<path d="M50 20 V34 M40 22 L43 34 M60 22 L57 34 M12 52 L24 56 M10 64 L22 64 M88 52 L76 56 M90 64 L78 64 M16 76 L28 72 M84 76 L72 72" stroke="#1a0a02" stroke-width="3.2" stroke-linecap="round"/>
<ellipse cx="50" cy="70" rx="20" ry="15" fill="url(#tm)"/>
${petEye(34, 46, 5, 'ti', 'ti')}${petEye(66, 46, 5, 'ti', 'ti')}${nose(62, '#e0607a')}
<path d="M50 67 V74 M42 76 Q50 82 58 76" stroke="#2a1008" stroke-width="2" fill="none" stroke-linecap="round"/>${whisk()}</svg>`;
  if (id === 'leao') {
    let m = '';
    for (let i = 0; i < 16; i++) { const a2 = (i / 16) * Math.PI * 2, x1 = 50 + Math.cos(a2) * 34, y1 = 54 + Math.sin(a2) * 34, x2 = 50 + Math.cos(a2) * 47, y2 = 54 + Math.sin(a2) * 47; m += `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="url(#lm1)" stroke-width="13" stroke-linecap="round"/>`; }
    return `<svg viewBox="0 0 100 100" ${X}><defs>${furG('lnf', '#ffe08a', '#e8a838', '#a8681a')}<linearGradient id="lm1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b86a1a"/><stop offset="1" stop-color="#5a2e08"/></linearGradient>${furG('lnm', '#fff6dc', '#f3dca8', '#c9a56a')}${irisG('lni', '#ffd05a', '#8a4a08')}</defs>${sh}
${m}<circle cx="50" cy="54" r="38" fill="#7a3f10" stroke="#3a1c06" stroke-width="2"/>
<circle cx="24" cy="30" r="9" fill="url(#lnf)" stroke="#3a1c06" stroke-width="2"/><circle cx="76" cy="30" r="9" fill="url(#lnf)" stroke="#3a1c06" stroke-width="2"/>
<ellipse cx="50" cy="56" rx="29" ry="29" fill="url(#lnf)" stroke="#6a3a0c" stroke-width="2"/>
<ellipse cx="50" cy="68" rx="15" ry="12" fill="url(#lnm)"/>
${petEye(38, 48, 4.4, 'lni', 'lni')}${petEye(62, 48, 4.4, 'lni', 'lni')}${nose(62, '#5a2a1a')}
<path d="M50 66 V72 M43 74 Q50 80 57 74" stroke="#2a1008" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
  }
  if (id === 'panda') return `<svg viewBox="0 0 100 100" ${X}><defs>${furG('pf', '#ffffff', '#f2f2f2', '#b9bfc4')}${irisG('pi', '#6a4a2a', '#150a04')}</defs>${sh}
<circle cx="18" cy="22" r="14" fill="#1b1b1f" stroke="#000" stroke-width="2"/><circle cx="82" cy="22" r="14" fill="#1b1b1f" stroke="#000" stroke-width="2"/>
<ellipse cx="50" cy="56" rx="40" ry="37" fill="url(#pf)" stroke="#2a2a2e" stroke-width="2.2"/>
<ellipse cx="33" cy="48" rx="11" ry="14" fill="#1b1b1f" transform="rotate(25 33 48)"/><ellipse cx="67" cy="48" rx="11" ry="14" fill="#1b1b1f" transform="rotate(-25 67 48)"/>
<circle cx="35" cy="48" r="4.6" fill="#fff"/><circle cx="65" cy="48" r="4.6" fill="#fff"/><circle cx="35.4" cy="48.4" r="2.6" fill="url(#pi)"/><circle cx="64.6" cy="48.4" r="2.6" fill="url(#pi)"/><circle cx="34.4" cy="47.2" r="1" fill="#fff"/><circle cx="63.6" cy="47.2" r="1" fill="#fff"/>
<ellipse cx="50" cy="68" rx="16" ry="12" fill="#fff" stroke="#c8ccd0" stroke-width="1"/>${nose(63)}
<path d="M50 67 V73 M43 75 Q50 81 57 75" stroke="#222" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
  if (id === 'urso') return `<svg viewBox="0 0 100 100" ${X}><defs>${furG('uf', '#c18a58', '#8d5a32', '#3d2410')}${furG('um', '#f3dcb8', '#dcb98a', '#a98355')}${irisG('ui', '#a86a2a', '#2a1608')}</defs>${sh}
<circle cx="20" cy="22" r="14" fill="url(#uf)" stroke="#2e1a0c" stroke-width="2.2"/><circle cx="80" cy="22" r="14" fill="url(#uf)" stroke="#2e1a0c" stroke-width="2.2"/><circle cx="20" cy="23" r="7" fill="#c89a72"/><circle cx="80" cy="23" r="7" fill="#c89a72"/>
<ellipse cx="50" cy="56" rx="39" ry="37" fill="url(#uf)" stroke="#2e1a0c" stroke-width="2.2"/>
${tufts([[14, 56, 6, 6], [86, 56, -6, 6], [22, 36, 5, 5], [78, 36, -5, 5], [50, 22, 0, 7]], '#2e1a0c')}
<ellipse cx="50" cy="68" rx="19" ry="15" fill="url(#um)" stroke="#8a6238" stroke-width="1.2"/>
${petEye(34, 46, 4.4, 'ui', 'ui')}${petEye(66, 46, 4.4, 'ui', 'ui')}${nose(61)}
<path d="M50 66 V73 M42 75 Q50 81 58 75" stroke="#2a1608" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
  return `<svg viewBox="0 0 100 100" ${X}><defs>${furG('rf', '#ffc27a', '#f08a3c', '#a8481a')}${furG('rm', '#ffffff', '#fff0dc', '#e2c8a8')}${irisG('ri', '#ffd96a', '#a8601a')}</defs>${sh}
<path d="M8 4 L38 30 H62 L92 4 L94 46 C94 72 76 92 50 94 C24 92 6 72 6 46Z" fill="url(#rf)" stroke="#6a2f0c" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M14 12 L32 30 L15 40Z M86 12 L68 30 L85 40Z" fill="#2a1208"/>
<path d="M18 62 C30 52 70 52 82 62 C74 88 26 88 18 62Z" fill="url(#rm)"/>
${tufts([[8, 54, 8, 5], [92, 54, -8, 5], [10, 66, 8, 4], [90, 66, -8, 4], [50, 32, 0, 8]], '#8a3a10')}
<path d="M23 44 Q34 37 44 46 M77 44 Q66 37 56 46" stroke="#4a1e08" stroke-width="2.6" fill="none" stroke-linecap="round"/>
${petEye(34, 47, 4.8, 'ri', 'ri')}${petEye(66, 47, 4.8, 'ri', 'ri')}${nose(69)}
<path d="M50 74 V78 M44 80 Q50 84 56 80" stroke="#222" stroke-width="1.8" fill="none" stroke-linecap="round"/>${whisk()}</svg>`;
}

export const crosshairSvg = `<svg viewBox="0 0 100 100" ${X}><circle cx="50" cy="50" r="30" fill="#ff3b30" fill-opacity=".18" stroke="#fff" stroke-width="6"/><circle cx="50" cy="50" r="30" fill="none" stroke="#ff3b30" stroke-width="2.5"/><path d="M50 6 V34 M50 66 V94 M6 50 H34 M66 50 H94" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="50" r="4" fill="#ff3b30"/></svg>`;

export function bossSvg(i: number) {
  if (i === 0) return `<svg viewBox="0 0 100 100" ${X}><path d="M10 92 C4 60 24 30 50 30 C76 30 96 60 90 92Z" fill="#5fd36a" stroke="#1f7a2c" stroke-width="3"/><ellipse cx="38" cy="62" rx="7" ry="9" fill="#fff"/><ellipse cx="62" cy="62" rx="7" ry="9" fill="#fff"/><circle cx="39" cy="64" r="4" fill="#111"/><circle cx="61" cy="64" r="4" fill="#111"/><path d="M38 78 Q50 88 62 78" stroke="#1f7a2c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M34 22 L50 8 L66 22 L58 32 H42Z" fill="#f3bf4b" stroke="#a8610c" stroke-width="2"/></svg>`;
  if (i === 1) return `<svg viewBox="0 0 100 100" ${X}><path d="M2 40 L26 50 L24 30Z M98 40 L74 50 L76 30Z" fill="#7bb34a" stroke="#365f1a" stroke-width="2.5"/><ellipse cx="50" cy="56" rx="30" ry="34" fill="#8fc65a" stroke="#365f1a" stroke-width="3"/><path d="M20 36 Q50 18 80 36 L80 46 H20Z" fill="#c4553a" stroke="#6a2a18" stroke-width="2.5"/><circle cx="38" cy="58" r="6" fill="#ffe27a" stroke="#365f1a" stroke-width="2"/><circle cx="62" cy="58" r="6" fill="#ffe27a" stroke="#365f1a" stroke-width="2"/><rect x="36" y="56" width="4" height="9" fill="#111"/><rect x="60" y="56" width="4" height="9" fill="#111"/><path d="M34 78 Q50 90 66 78 L62 74 H38Z" fill="#fff" stroke="#365f1a" stroke-width="2"/></svg>`;
  if (i === 2) return `<svg viewBox="0 0 100 100" ${X}><rect x="22" y="14" width="56" height="34" rx="6" fill="#9aa4ad" stroke="#4a545d" stroke-width="3"/><rect x="12" y="48" width="76" height="40" rx="8" fill="#838e98" stroke="#4a545d" stroke-width="3"/><rect x="2" y="50" width="16" height="36" rx="6" fill="#9aa4ad" stroke="#4a545d" stroke-width="3"/><rect x="82" y="50" width="16" height="36" rx="6" fill="#9aa4ad" stroke="#4a545d" stroke-width="3"/><rect x="32" y="26" width="12" height="8" fill="#ff7a3c"/><rect x="56" y="26" width="12" height="8" fill="#ff7a3c"/><path d="M30 60 L44 66 M70 60 L56 70" stroke="#4a545d" stroke-width="3"/></svg>`;
  if (i === 3) return dragonSvg('#2fb1a6');
  return `<svg viewBox="0 0 100 100" ${X}><defs><radialGradient id="lg" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#d6a8ff" stop-opacity=".9"/><stop offset="1" stop-color="#d6a8ff" stop-opacity="0"/></radialGradient></defs><circle cx="50" cy="52" r="48" fill="url(#lg)"/><path d="M30 28 L38 10 L50 22 L62 10 L70 28Z" fill="#f3bf4b" stroke="#a8610c" stroke-width="2.5"/><path d="M50 26 C74 26 84 44 80 62 C78 72 70 76 68 84 H32 C30 76 22 72 20 62 C16 44 26 26 50 26Z" fill="#f4efe4" stroke="#4a4560" stroke-width="3"/><ellipse cx="38" cy="54" rx="9" ry="11" fill="#2a1f3d"/><ellipse cx="62" cy="54" rx="9" ry="11" fill="#2a1f3d"/><circle cx="38" cy="56" r="3" fill="#b06cff"/><circle cx="62" cy="56" r="3" fill="#b06cff"/><path d="M46 68 L50 62 L54 68Z" fill="#2a1f3d"/><path d="M38 84 V92 M46 84 V92 M54 84 V92 M62 84 V92" stroke="#4a4560" stroke-width="3"/></svg>`;
}

// Arte de abertura (retrato 400x800): tempestade, lua de sangue, vulcão e castelo sombrio
export function introSvg() {
  const stars = Array.from({ length: 40 }, (_, i) => {
    const x = (i * 83) % 400, y = (i * 137) % 360, r = 0.7 + (i % 3) * 0.5;
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd9c9" opacity="${0.35 + (i % 4) * 0.12}"/>`;
  }).join('');
  const clouds = [[40, 120, 1.4], [330, 90, 1.2], [200, 200, 1.8], [90, 300, 1.3], [330, 280, 1.5]]
    .map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})" opacity=".55"><ellipse rx="60" ry="14" fill="#2a0f2e"/><ellipse cx="-24" cy="-8" rx="30" ry="14" fill="#34123a"/><ellipse cx="22" cy="-10" rx="34" ry="15" fill="#2a0f2e"/></g>`).join('');
  const tower = (x: number, y: number, w: number, h: number) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#ic)"/><polygon points="${x - 4},${y + 2} ${x + w / 2},${y - w * 1.3} ${x + w + 4},${y + 2}" fill="#0b0414"/><rect x="${x + w / 2 - 3}" y="${y + 16}" width="6" height="11" rx="2" fill="#ffb347"/><rect x="${x + w / 2 - 3}" y="${y + 40}" width="6" height="11" rx="2" fill="#ff8a2a" opacity=".85"/>`;
  return `<svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" ${X}><defs>
<linearGradient id="is" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07030f"/><stop offset=".45" stop-color="#2b0f3a"/><stop offset=".78" stop-color="#8a2430"/><stop offset="1" stop-color="#ff7a2a"/></linearGradient>
<radialGradient id="im"><stop offset="0" stop-color="#ffb08a"/><stop offset=".5" stop-color="#e8483b" stop-opacity=".4"/><stop offset="1" stop-color="#e8483b" stop-opacity="0"/></radialGradient>
<radialGradient id="iv"><stop offset="0" stop-color="#ffcf6a"/><stop offset=".4" stop-color="#ff5a1a" stop-opacity=".6"/><stop offset="1" stop-color="#ff5a1a" stop-opacity="0"/></radialGradient>
<linearGradient id="ic" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a1538"/><stop offset="1" stop-color="#0d0618"/></linearGradient>
<linearGradient id="ifog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a14a4a" stop-opacity="0"/><stop offset="1" stop-color="#3a1020" stop-opacity=".85"/></linearGradient></defs>
<rect width="400" height="800" fill="url(#is)"/>${stars}
<circle cx="290" cy="170" r="110" fill="url(#im)"/><circle cx="290" cy="170" r="42" fill="#ff8f6a"/><circle cx="290" cy="170" r="42" fill="#7a0f1a" opacity=".25"/><circle cx="277" cy="160" r="8" fill="#c9503a" opacity=".6"/><circle cx="302" cy="182" r="6" fill="#c9503a" opacity=".6"/>
${clouds}
<polygon points="0,560 60,470 110,530 170,420 235,520 300,450 360,515 400,480 400,800 0,800" fill="#26102c"/>
<polygon points="150,470 170,420 195,470 175,500" fill="#ff5a1a" opacity=".8"/><circle cx="170" cy="415" r="46" fill="url(#iv)"/>
<polygon points="0,620 90,560 160,610 240,545 320,610 400,570 400,800 0,800" fill="#170a22"/>
<g><rect x="150" y="560" width="110" height="80" fill="url(#ic)"/>${tower(134, 540, 26, 100)}${tower(190, 500, 30, 140)}${tower(252, 548, 24, 92)}
<path d="M150 560 H260 V570 H150Z" fill="#0b0414"/><path d="M158 560 v-8 h8 v8 M176 560 v-8 h8 v8 M232 560 v-8 h8 v8 M250 560 v-8 h8 v8" fill="#0b0414"/></g>
<rect y="640" width="400" height="160" fill="#0a0414"/>
<path d="M0 650 Q60 630 120 648 T240 646 T400 640 V800 H0Z" fill="#12061c"/>
<rect y="560" width="400" height="140" fill="url(#ifog)"/></svg>`;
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
  const st = Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 97) % 400}" cy="${(i * 211) % 800}" r="${0.8 + (i % 3) * 0.6}" fill="#fff" opacity="${0.2 + (i % 4) * 0.08}"/>`).join('');
  return `<svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" ${X}><defs><linearGradient id="bgg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c2238"/><stop offset=".55" stop-color="#10303a"/><stop offset="1" stop-color="#3a1018"/></linearGradient></defs><rect width="400" height="800" fill="url(#bgg)"/>${st}</svg>`;
}

// Botão redondo de girar, com brilho
export function spinBtnSvg() {
  return `<svg viewBox="0 0 200 200" ${X}><defs><radialGradient id="sb1" cx="38%" cy="28%" r="80%"><stop offset="0" stop-color="#ff8a6b"/><stop offset=".55" stop-color="#e5483b"/><stop offset="1" stop-color="#9c1d14"/></radialGradient></defs>
<circle cx="100" cy="106" r="92" fill="#5a0f0a"/><circle cx="100" cy="100" r="92" fill="#ffd0c4"/><circle cx="100" cy="100" r="84" fill="url(#sb1)"/>
<path d="M34 78 C48 38 92 22 132 32" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".45"/><ellipse cx="100" cy="164" rx="46" ry="9" fill="#7a140c" opacity=".35"/></svg>`;
}

// Chamas para invasões (prédio incendiado)
export const fireSvg = `<svg viewBox="0 0 100 100" ${X}><defs><linearGradient id="fg1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff3b0a"/><stop offset=".55" stop-color="#ff9a1a"/><stop offset="1" stop-color="#fff2a0"/></linearGradient></defs>
<path d="M50 4 C58 24 76 32 74 56 C73 74 62 86 50 88 C38 86 27 74 26 56 C25 42 36 36 40 22 C44 30 46 32 50 4Z" fill="url(#fg1)"/>
<path d="M50 40 C55 52 64 56 62 68 C61 78 55 82 50 82 C45 82 39 78 38 68 C37 58 46 52 50 40Z" fill="#fff6c0" opacity=".9"/>
<path d="M18 90 C14 76 22 66 26 58 C28 68 32 72 30 82Z M82 90 C86 76 78 66 74 58 C72 68 68 72 70 82Z" fill="#ff6a1a" opacity=".9"/></svg>`;

// Dragão de perfil rugindo (abertura): cabeça e pescoço, boca aberta, chifres e espinhos. 360x262
export function roarDragonSvg() {
  const spines = [[118, 100], [92, 124], [68, 152], [46, 184], [26, 218], [8, 248]]
    .map(([x, y], i) => `<path d="M${x} ${y} l${-18 - i} ${-14 - i * 1.5} l${6 + i} ${16}Z" fill="#3a0d0a" stroke="#1a0404" stroke-width="1"/>`).join('');
  const scales = Array.from({ length: 12 }, (_, i) => `<path d="M${40 + i * 12} ${250 - i * 9} q-14 -20 -6 -46" stroke="#5a1410" stroke-width="1.2" fill="none" opacity=".5"/>`).join('');
  const teethU = [332, 318, 304, 290, 276, 262].map((x, i) => `<path d="M${x} ${128 + (i * 0.4)} l-4 ${14 - i * 0.6} l-5 -12Z" fill="#fffbe8" stroke="#bda" stroke-width=".4"/>`).join('');
  const teethL = [326, 310, 294, 278, 262].map((x, i) => `<path d="M${x} ${190 - i * 4.5} l-3 -14 l8 2Z" fill="#fffbe8" stroke="#bda" stroke-width=".4"/>`).join('');
  return `<svg viewBox="0 0 360 262" ${X}><defs>
<linearGradient id="rd1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8452a"/><stop offset=".45" stop-color="#a8201a"/><stop offset="1" stop-color="#3a0a0a"/></linearGradient>
<linearGradient id="rd2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4c26a"/><stop offset="1" stop-color="#b8602a"/></linearGradient>
<linearGradient id="rhn" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#4a3018"/><stop offset=".6" stop-color="#e9dcb4"/><stop offset="1" stop-color="#fffbe8"/></linearGradient>
<radialGradient id="rey" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#fffbd0"/><stop offset=".4" stop-color="#ffd23a"/><stop offset="1" stop-color="#ff4a0a"/></radialGradient>
<radialGradient id="rmo" cx="85%" cy="50%" r="80%"><stop offset="0" stop-color="#fff2a0"/><stop offset=".4" stop-color="#ff7a1a"/><stop offset="1" stop-color="#3a0606"/></radialGradient></defs>
<path d="M-10 262 L-10 240 C30 190 70 140 118 102 C140 80 172 60 208 58 C244 56 276 68 304 88 C322 98 338 106 350 112 C352 120 346 126 336 126 C312 128 292 130 270 132 C250 134 232 140 214 150 C190 190 150 236 122 262Z" fill="url(#rd1)" stroke="#2a0606" stroke-width="3" stroke-linejoin="round"/>
${scales}
<path d="M214 150 C196 188 160 230 130 262 L90 262 C120 230 160 190 190 150Z" fill="url(#rd2)" opacity=".9"/>
<path d="M214 150 L336 128 L330 192 L322 202 L214 180Z" fill="url(#rmo)" stroke="#2a0606" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M214 150 L322 202 L328 192 L330 196 C300 214 250 206 214 184Z" fill="#8a1a14" stroke="#2a0606" stroke-width="2"/>
${teethL}${teethU}
<path d="M210 118 L176 112 L202 132 L172 140 L208 152Z" fill="#3a0d0a" stroke="#1a0404" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M180 70 C150 44 108 34 64 46 C106 50 138 64 160 86Z" fill="url(#rhn)" stroke="#2a0606" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M200 62 C186 34 160 16 126 12 C156 24 172 40 182 64Z" fill="url(#rhn)" stroke="#2a0606" stroke-width="2" stroke-linejoin="round"/>
${spines}
<path d="M120 100 C142 80 172 62 208 60 C244 58 276 70 304 90" fill="none" stroke="#ff9a6a" stroke-width="2" opacity=".6"/>
<path d="M222 90 Q240 74 262 86 Q242 100 222 90Z" fill="url(#rey)" stroke="#1a0404" stroke-width="2"/><ellipse cx="244" cy="88" rx="2.2" ry="7" fill="#100202"/><circle cx="239" cy="84" r="1.8" fill="#fff"/>
<path d="M214 80 Q240 62 268 82" fill="none" stroke="#1a0404" stroke-width="6" stroke-linecap="round"/>
<ellipse cx="338" cy="113" rx="3.4" ry="2.2" fill="#ff7a1a"/><ellipse cx="338" cy="113" rx="5.5" ry="3.8" fill="#ffd36a" opacity=".35"/>
</svg>`;
}

// Jato de fogo saindo da boca (400x200, nasce na esquerda)
export const fireBreathSvg = `<svg viewBox="0 0 400 200" ${X}><defs>
<linearGradient id="fb1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff6c0"/><stop offset=".35" stop-color="#ffb02a"/><stop offset=".75" stop-color="#ff4a0a"/><stop offset="1" stop-color="#a81408" stop-opacity="0"/></linearGradient>
<linearGradient id="fb2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#ffe27a"/><stop offset="1" stop-color="#ff9a1a" stop-opacity="0"/></linearGradient></defs>
<path d="M0 96 C60 70 120 40 190 34 C270 28 340 46 400 20 C380 52 396 70 372 92 C396 112 380 134 400 170 C330 150 270 176 190 168 C120 160 60 126 0 104Z" fill="url(#fb1)"/>
<path d="M0 98 C70 80 130 62 200 60 C270 58 330 70 380 60 C360 82 372 96 352 100 C374 112 360 126 380 142 C320 128 270 140 200 136 C130 132 70 116 0 102Z" fill="#ff8a1a" opacity=".85"/>
<path d="M0 99 C80 90 150 82 220 84 C280 84 330 88 360 96 C320 106 280 112 220 112 C150 112 80 108 0 101Z" fill="url(#fb2)"/>
<circle cx="120" cy="60" r="7" fill="#ffc24a" opacity=".8"/><circle cx="240" cy="36" r="5" fill="#ff8a1a" opacity=".8"/><circle cx="300" cy="150" r="6" fill="#ff8a1a" opacity=".7"/><circle cx="190" cy="150" r="4" fill="#ffd36a" opacity=".8"/></svg>`;

// Dragão completo voando (de lado, virado para a direita). Corpo e asas são separados para a asa bater.
export function dragonFlyBody(color = '#ff7a3c') {
  const u = 'f' + color.slice(1);
  const dk = shade(color, -0.55), md = shade(color, -0.25), lt = shade(color, 0.4);
  return `<svg viewBox="0 0 200 100" ${X}><defs><linearGradient id="fb${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lt}"/><stop offset=".5" stop-color="${color}"/><stop offset="1" stop-color="${dk}"/></linearGradient>
<linearGradient id="fl${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2c8"/><stop offset="1" stop-color="#d9a860"/></linearGradient></defs>
<path d="M74 52 C52 50 34 60 18 52 L4 44 L10 58 L22 66 C40 72 60 72 78 66Z" fill="url(#fb${u})" stroke="${dk}" stroke-width="2" stroke-linejoin="round"/>
<path d="M4 44 L0 58 L12 56Z" fill="${dk}"/>
<path d="M56 50 L62 42 L66 50Z M72 46 L78 36 L84 46Z M90 44 L96 34 L102 44Z M108 44 L114 34 L119 46Z" fill="${dk}" stroke="#000" stroke-width=".6"/>
<path d="M104 66 L108 80 L100 84 L106 86 M118 64 L124 76 L116 80" stroke="${dk}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M62 56 C62 38 100 34 122 46 L124 64 C104 76 66 76 62 56Z" fill="url(#fb${u})" stroke="${dk}" stroke-width="2" stroke-linejoin="round"/>
<path d="M66 62 C90 76 114 72 124 62 L124 67 C108 80 70 80 66 62Z" fill="url(#fl${u})" stroke="${dk}" stroke-width="1"/>
<path d="M112 48 C128 42 136 30 142 22 L158 30 C150 42 142 54 126 64Z" fill="url(#fb${u})" stroke="${dk}" stroke-width="2" stroke-linejoin="round"/>
<path d="M136 22 C150 14 170 20 186 33 L170 40 L148 38Z" fill="url(#fb${u})" stroke="${dk}" stroke-width="2" stroke-linejoin="round"/>
<path d="M150 38 L178 44 L184 52 C170 52 158 48 148 42Z" fill="${md}" stroke="${dk}" stroke-width="2" stroke-linejoin="round"/>
<path d="M156 38 L158 44 L160 38Z M166 40 L168 46 L170 41Z" fill="#fff"/>
<path d="M142 22 L126 8 L148 18Z M148 20 L138 4 L154 17Z" fill="#e9dcb4" stroke="${dk}" stroke-width="1.5" stroke-linejoin="round"/>
<ellipse cx="158" cy="28" rx="5" ry="3.4" fill="#ffd23a" stroke="${dk}" stroke-width="1.2"/><ellipse cx="159" cy="28" rx="1.2" ry="3" fill="#100404"/>
<circle cx="180" cy="34" r="1.6" fill="${dk}"/>
<path d="M186 40 C196 38 198 46 192 48" fill="none" stroke="#ff7a1a" stroke-width="3" stroke-linecap="round" opacity=".0"/></svg>`;
}
export function dragonFlyWing(color = '#ff7a3c') {
  const u = 'w' + color.slice(1);
  const dk = shade(color, -0.6), md = shade(color, -0.3);
  return `<svg viewBox="0 0 100 100" ${X}><defs><linearGradient id="wm${u}" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${md}"/><stop offset="1" stop-color="${shade(color, -0.05)}" stop-opacity=".92"/></linearGradient></defs>
<path d="M50 50 L6 4 Q18 22 2 30 Q16 38 12 52 Q26 54 32 66 Q40 56 50 50Z" fill="url(#wm${u})" stroke="${dk}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M50 50 L6 4 M50 50 L2 30 M50 50 L12 52 M50 50 L32 66" stroke="${dk}" stroke-width="2" stroke-linecap="round" fill="none"/>
<circle cx="50" cy="50" r="4" fill="${md}" stroke="${dk}" stroke-width="1.2"/></svg>`;
}

// Papai Noel, chefe de Natal (de frente, com ar de poucos amigos)
export function santaBossSvg() {
  return `<svg viewBox="0 0 100 100" ${X}><defs><radialGradient id="sk1" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#ffd9bd"/><stop offset="1" stop-color="#e09a7a"/></radialGradient>
<linearGradient id="sh1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff4a4a"/><stop offset="1" stop-color="#9c1515"/></linearGradient>
<radialGradient id="sb1" cx="50%" cy="30%" r="80%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#cfd8e0"/></radialGradient></defs>
<ellipse cx="50" cy="96" rx="34" ry="3.5" fill="#000" opacity=".3"/>
<path d="M14 98 C14 78 28 72 50 72 C72 72 86 78 86 98Z" fill="url(#sh1)" stroke="#5a0808" stroke-width="2"/>
<path d="M14 98 C14 90 18 84 24 80 L24 98Z M86 98 C86 90 82 84 76 80 L76 98Z" fill="#fff" opacity=".9"/>
<rect x="44" y="82" width="12" height="16" fill="#1a1a1a"/><rect x="46" y="85" width="8" height="10" rx="1" fill="none" stroke="#f3bf4b" stroke-width="2"/>
<path d="M18 52 C16 78 30 96 50 98 C70 96 84 78 82 52 C74 62 62 62 50 62 C38 62 26 62 18 52Z" fill="url(#sb1)" stroke="#8a97a3" stroke-width="2"/>
<path d="M30 76 q4 6 8 0 M46 82 q4 6 8 0 M62 76 q4 6 8 0 M24 64 q3 5 6 0 M70 64 q3 5 6 0" fill="none" stroke="#b9c4cd" stroke-width="1.6" stroke-linecap="round"/>
<ellipse cx="50" cy="48" rx="28" ry="22" fill="url(#sk1)" stroke="#8a4a30" stroke-width="2"/>
<circle cx="32" cy="52" r="6" fill="#ff7a7a" opacity=".5"/><circle cx="68" cy="52" r="6" fill="#ff7a7a" opacity=".5"/>
<path d="M30 40 L44 44 M70 40 L56 44" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M30 38 L44 43 M70 38 L56 43" stroke="#cfd8e0" stroke-width="1.5" stroke-linecap="round"/>
<ellipse cx="38" cy="46" rx="4.5" ry="3.6" fill="#fff"/><ellipse cx="62" cy="46" rx="4.5" ry="3.6" fill="#fff"/>
<circle cx="39" cy="46.5" r="2.6" fill="#16a34a"/><circle cx="61" cy="46.5" r="2.6" fill="#16a34a"/><circle cx="39" cy="46.5" r="1.2" fill="#000"/><circle cx="61" cy="46.5" r="1.2" fill="#000"/>
<circle cx="38" cy="45.5" r=".8" fill="#fff"/><circle cx="60" cy="45.5" r=".8" fill="#fff"/>
<ellipse cx="50" cy="55" rx="5" ry="4" fill="#e8806a" stroke="#8a4a30" stroke-width="1.2"/>
<path d="M22 58 C26 70 38 68 50 63 C62 68 74 70 78 58 C70 62 60 60 50 58 C40 60 30 62 22 58Z" fill="url(#sb1)" stroke="#8a97a3" stroke-width="1.5"/>
<path d="M40 68 C46 74 54 74 60 68 C54 70 46 70 40 68Z" fill="#7a1a1a"/>
<path d="M18 38 C18 18 32 6 54 8 C70 10 80 20 82 38 C70 30 30 30 18 38Z" fill="url(#sh1)" stroke="#5a0808" stroke-width="2"/>
<path d="M14 38 C14 30 30 28 50 30 C70 28 86 30 86 38 C86 46 70 38 50 38 C30 38 14 46 14 38Z" fill="url(#sb1)" stroke="#8a97a3" stroke-width="2"/>
<circle cx="80" cy="14" r="9" fill="url(#sb1)" stroke="#8a97a3" stroke-width="2"/><path d="M62 10 C70 8 76 10 80 14" stroke="#9c1515" stroke-width="0"/>
</svg>`;
}
// Raios de luz para a abertura dos baús
export function sunburstSvg(color = '#ffd36a') {
  const rays = Array.from({ length: 12 }, (_, i) => { const a = (i * 30 * Math.PI) / 180, b = ((i * 30 + 14) * Math.PI) / 180; return `<polygon points="100,100 ${100 + 100 * Math.cos(a)},${100 + 100 * Math.sin(a)} ${100 + 100 * Math.cos(b)},${100 + 100 * Math.sin(b)}" fill="${color}" opacity=".5"/>`; }).join('');
  return `<svg viewBox="0 0 200 200" ${X}><defs><radialGradient id="sbg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs>${rays}<circle cx="100" cy="100" r="60" fill="url(#sbg)"/></svg>`;
}

// Dragão completo e realista, de lado, virado para a direita: asas com ossos e membrana, escamas, musculatura, garras,
// cauda longa, cabeça com chifres e dentes, olho brilhante e brasas. 300x220
const KIND: Record<string, string> = { '#4de8c8': 'aurora', '#d03a1a': 'magma', '#2a2f55': 'lua', '#f4f1ff': 'sol' };
export function dragonFullSvg(color = '#ff7a3c', fire = false) {
  const kind = KIND[color];
  const u = 'u' + color.slice(1) + (fire ? 'f' : '');
  const dk = shade(color, -0.65), md = shade(color, -0.35), mid = shade(color, -0.12), lt = shade(color, 0.45);
  const spines = Array.from({ length: 9 }, (_, i) => { const x = 96 + i * 13, y = 98 - Math.sin(i / 8 * Math.PI) * 10 - i * 1.5; const h = 16 - Math.abs(i - 4) * 1.4; return `<path d="M${x - 5} ${y + 5} L${x + 1} ${y - h} L${x + 6} ${y + 5}Z" fill="${dk}" stroke="#000" stroke-width=".6"/>`; }).join('');
  const tailSp = [[58, 150], [44, 156], [30, 156], [18, 150]].map(([x, y]) => `<path d="M${x - 4} ${y} L${x} ${y - 10} L${x + 4} ${y}Z" fill="${dk}"/>`).join('');
  const plates = Array.from({ length: 7 }, (_, i) => `<path d="M${112 + i * 11} ${138 - i * 2.2} q4 14 -3 20" fill="none" stroke="#7a5324" stroke-width="1.2" opacity=".6"/>`).join('');
  const back = kind === 'aurora' ? `<path d="M10 40 C70 0 130 70 200 20 S290 50 300 30" fill="none" stroke="#5affc8" stroke-width="14" opacity=".35" stroke-linecap="round"/><path d="M0 70 C60 30 130 100 210 50 S280 80 300 60" fill="none" stroke="#a07aff" stroke-width="10" opacity=".35" stroke-linecap="round"/>`
    : kind === 'lua' ? `<circle cx="150" cy="70" r="64" fill="#dfe6ff" opacity=".2"/><circle cx="172" cy="62" r="56" fill="#1a1a3a" opacity=".5"/>${[[40, 20], [260, 30], [30, 120], [280, 120], [200, 8], [90, 6]].map(([x, y]) => `<path d="M${x} ${y - 5} L${x + 1.5} ${y - 1.5} L${x + 5} ${y} L${x + 1.5} ${y + 1.5} L${x} ${y + 5} L${x - 1.5} ${y + 1.5} L${x - 5} ${y} L${x - 1.5} ${y - 1.5}Z" fill="#fffbd0"/>`).join('')}`
    : kind === 'sol' ? `<ellipse cx="236" cy="34" rx="46" ry="46" fill="#ffe27a" opacity=".25"/>${Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return `<line x1="${236 + Math.cos(a) * 30}" y1="${34 + Math.sin(a) * 30}" x2="${236 + Math.cos(a) * 46}" y2="${34 + Math.sin(a) * 46}" stroke="#ffd23a" stroke-width="3" stroke-linecap="round" opacity=".8"/>`; }).join('')}<circle cx="236" cy="34" r="30" fill="none" stroke="#ffe27a" stroke-width="4" opacity=".9"/>` : '';
  const front = kind === 'magma' ? `<path d="M96 110 l14 8 l-6 12 l16 6 M130 96 l10 14 l12 -4 l4 16 M164 112 l-8 14 l14 8" fill="none" stroke="#ffb02a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M96 110 l14 8 l-6 12 l16 6 M130 96 l10 14 l12 -4 l4 16 M164 112 l-8 14 l14 8" fill="none" stroke="#fff2a0" stroke-width=".9" stroke-linecap="round" stroke-linejoin="round"/>${[[60, 80], [200, 150], [20, 110], [250, 100]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#ff8a2a"/>`).join('')}` : '';
  const flame = fire ? `<g><path d="M262 78 C290 62 300 84 300 92 C288 90 276 100 262 88Z" fill="#ff6a1a"/><path d="M262 80 C284 70 294 82 294 90 C284 88 274 94 262 86Z" fill="#ffc83a"/><path d="M262 82 C276 78 284 84 284 88 C276 88 270 90 262 86Z" fill="#fffbd0"/></g>` : '';
  return `<svg viewBox="-6 -12 320 236" ${X}><defs>
<linearGradient id="a${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lt}"/><stop offset=".25" stop-color="${color}"/><stop offset=".7" stop-color="${mid}"/><stop offset="1" stop-color="${dk}"/></linearGradient>
<linearGradient id="b${u}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f6dca0"/><stop offset=".5" stop-color="#e2b46c"/><stop offset="1" stop-color="#a8742e"/></linearGradient>
<linearGradient id="w${u}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${shade(color, 0.15)}" stop-opacity=".95"/><stop offset=".6" stop-color="${md}"/><stop offset="1" stop-color="${dk}"/></linearGradient>
<linearGradient id="n${u}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#4a3018"/><stop offset=".7" stop-color="#e9dcb4"/><stop offset="1" stop-color="#fffbe8"/></linearGradient>
<radialGradient id="e${u}"><stop offset="0" stop-color="#fffbd0"/><stop offset=".5" stop-color="#ffc21a"/><stop offset="1" stop-color="#ff3a0a"/></radialGradient>
<radialGradient id="s${u}"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<radialGradient id="g${u}" cx="50%" cy="60%" r="55%"><stop offset="0" stop-color="${color}" stop-opacity=".35"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>
<pattern id="p${u}" width="9" height="7" patternUnits="userSpaceOnUse"><path d="M0 6 q4.5 -7 9 0" fill="none" stroke="${dk}" stroke-width=".9" opacity=".55"/><path d="M-4.5 2.5 q4.5 -7 9 0 M4.5 2.5 q4.5 -7 9 0" fill="none" stroke="${dk}" stroke-width=".9" opacity=".4"/></pattern></defs>
<ellipse cx="150" cy="110" rx="140" ry="95" fill="url(#g${u})"/>${back}
<ellipse cx="148" cy="208" rx="104" ry="9" fill="url(#s${u})"/>
<path d="M150 100 L96 6 Q104 28 88 34 Q108 44 98 62 Q118 62 122 84 Q138 70 160 88Z" fill="url(#w${u})" stroke="${dk}" stroke-width="2" stroke-linejoin="round" opacity=".75"/>
<path d="M120 104 L30 14 Q42 38 18 50 Q40 62 30 82 Q54 82 60 104 Q78 90 92 112 Q104 96 128 120Z" fill="url(#w${u})" stroke="${dk}" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M122 104 L30 14 M122 104 L18 50 M122 104 L30 82 M122 104 L60 104 M122 104 L92 112" stroke="${dk}" stroke-width="2.6" stroke-linecap="round" fill="none"/>
<path d="M122 104 L30 14 M122 104 L18 50 M122 104 L30 82" stroke="${lt}" stroke-width=".8" stroke-linecap="round" fill="none" opacity=".5"/>
<circle cx="122" cy="104" r="6" fill="${mid}" stroke="${dk}" stroke-width="1.6"/>
<path d="M92 142 C70 144 56 160 34 166 C20 170 8 160 4 150 C2 160 10 176 32 178 C60 180 80 168 104 156Z" fill="url(#a${u})" stroke="${dk}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M4 150 L0 138 L14 146Z M4 150 L-0 160 L10 154Z" fill="${dk}"/>${tailSp}
<path d="M104 134 C90 140 84 158 90 176 L78 190 L72 196 L98 198 L108 188 L116 168 L130 150Z" fill="url(#a${u})" stroke="${dk}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M72 196 l-5 6 M80 198 l-2 7 M90 198 l1 7" stroke="#efe3bc" stroke-width="3" stroke-linecap="round"/>
<path d="M170 138 L174 184 L158 192 L186 196 L196 186 L192 146Z" fill="url(#a${u})" stroke="${dk}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M158 192 l-5 6 M166 195 l-2 7 M176 196 l1 7" stroke="#efe3bc" stroke-width="3" stroke-linecap="round"/>
<path d="M82 112 C80 84 130 72 176 84 C204 92 214 110 206 130 C196 156 128 168 98 154 C86 146 82 130 82 112Z" fill="url(#a${u})" stroke="${dk}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M82 112 C80 84 130 72 176 84 C204 92 214 110 206 130 C196 156 128 168 98 154 C86 146 82 130 82 112Z" fill="url(#p${u})"/>
<path d="M92 122 C112 160 188 158 204 124 L204 134 C190 166 108 170 90 138Z" fill="url(#b${u})" stroke="${dk}" stroke-width="1.2"/>${plates}
<path d="M88 100 C108 82 150 80 190 90" fill="none" stroke="${lt}" stroke-width="2" opacity=".6" stroke-linecap="round"/>
${spines}
<path d="M190 94 C214 84 220 62 224 42 L248 48 C246 70 238 96 214 124Z" fill="url(#a${u})" stroke="${dk}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M190 94 C214 84 220 62 224 42 L248 48 C246 70 238 96 214 124Z" fill="url(#p${u})"/>
<path d="M226 44 L234 34 L244 48 M222 58 l10 4 M218 74 l10 4 M212 90 l10 4" stroke="${dk}" stroke-width="1.4" fill="none" opacity=".7"/>
<path d="M222 44 C236 26 266 28 288 50 L270 62 L242 60Z" fill="url(#a${u})" stroke="${dk}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M244 58 L282 64 L290 76 C270 80 252 72 240 62Z" fill="${md}" stroke="${dk}" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M250 62 L253 71 L257 63Z M262 65 L265 74 L269 66Z M274 68 L276 76 L280 69Z" fill="#fffbe8" stroke="#8a7a5a" stroke-width=".4"/>
<path d="M276 56 q4 0 6 3" stroke="${dk}" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M226 44 C212 30 198 14 170 8 C192 24 204 36 216 52Z" fill="url(#n${u})" stroke="${dk}" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M232 40 C224 20 206 4 180 -2 C200 14 212 28 222 46Z" fill="url(#n${u})" stroke="${dk}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M226 50 L212 54 L222 62 L210 68 L226 70Z" fill="${dk}"/>
<path d="M236 46 Q248 38 262 46" fill="none" stroke="${dk}" stroke-width="4" stroke-linecap="round"/>
<ellipse cx="250" cy="48" rx="7" ry="4.6" fill="url(#e${u})" stroke="${dk}" stroke-width="1.4"/><ellipse cx="251" cy="48" rx="1.4" ry="4" fill="#100404"/><circle cx="248" cy="46" r="1.3" fill="#fff"/>
<path d="M200 118 C220 112 232 126 224 142 L206 140 C210 132 206 126 200 118Z" fill="url(#a${u})" stroke="${dk}" stroke-width="2" stroke-linejoin="round"/>
<path d="M216 142 l-4 9 M224 140 l-1 10 M230 134 l5 7" stroke="#efe3bc" stroke-width="2.8" stroke-linecap="round"/>
${front}${flame}</svg>`;
}

// Papai Noel malvado e enorme, com o saco de presentes ao lado. 220x200
export function santaEvilSvg() {
  return `<svg viewBox="0 0 232 200" ${X}><defs>
<linearGradient id="se1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e5251f"/><stop offset=".6" stop-color="#a50f10"/><stop offset="1" stop-color="#5a0508"/></linearGradient>
<linearGradient id="se2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b47a44"/><stop offset="1" stop-color="#5a3414"/></linearGradient>
<radialGradient id="se3" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#f6c7a4"/><stop offset="1" stop-color="#c9825a"/></radialGradient>
<linearGradient id="se4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#c3ccd6"/></linearGradient>
<radialGradient id="se5"><stop offset="0" stop-color="#ffd36a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd36a" stop-opacity="0"/></radialGradient>
<radialGradient id="se6"><stop offset="0" stop-color="#ff5a3a" stop-opacity=".5"/><stop offset="1" stop-color="#ff5a3a" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="110" cy="193" rx="102" ry="8" fill="#000" opacity=".35"/>
<ellipse cx="56" cy="90" rx="52" ry="52" fill="url(#se5)"/><ellipse cx="150" cy="70" rx="70" ry="70" fill="url(#se6)"/>
<g transform="rotate(-14 40 80)"><rect x="22" y="70" width="26" height="26" rx="2" fill="#d6262c" stroke="#5a0808" stroke-width="2"/><rect x="33" y="70" width="4" height="26" fill="#ffd36a"/><rect x="22" y="81" width="26" height="4" fill="#ffd36a"/></g>
<g transform="rotate(10 64 70)"><rect x="52" y="60" width="26" height="28" rx="2" fill="#2f7be0" stroke="#0a2a5a" stroke-width="2"/><rect x="63" y="60" width="4" height="28" fill="#fff"/><rect x="52" y="72" width="26" height="4" fill="#fff"/></g>
<g transform="rotate(-4 46 52)"><rect x="36" y="44" width="22" height="22" rx="2" fill="#2fb45a" stroke="#0a3a1a" stroke-width="2"/><rect x="44" y="44" width="4" height="22" fill="#ffd36a"/></g>
<path d="M22 190 C-2 150 10 112 38 100 C46 94 70 94 80 100 C106 112 112 152 94 190Z" fill="url(#se2)" stroke="#2a1606" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M30 130 C40 150 40 170 34 186 M62 112 C72 140 74 166 70 188" fill="none" stroke="#2a1606" stroke-width="1.5" opacity=".5"/>
<path d="M36 100 C46 108 70 108 80 100 C76 94 44 94 36 100Z" fill="#8a5a24" stroke="#2a1606" stroke-width="2"/>
<path d="M40 104 q18 8 38 0" stroke="#ffd36a" stroke-width="3" fill="none" stroke-linecap="round"/>
<circle cx="14" cy="64" r="2.6" fill="#fff6c0"/><circle cx="92" cy="54" r="2" fill="#fff6c0"/><circle cx="30" cy="38" r="1.8" fill="#fff6c0"/>
<path d="M124 168 L150 168 L150 192 L116 192 Q114 176 124 168Z M154 168 L180 168 Q188 176 186 192 L154 192Z" fill="#17120f" stroke="#000" stroke-width="2"/>
<rect x="124" y="140" width="25" height="32" fill="#8a0c10"/><rect x="154" y="140" width="25" height="32" fill="#8a0c10"/>
<path d="M102 152 C96 112 112 88 152 86 C192 88 208 112 202 152Z" fill="url(#se1)" stroke="#3a0406" stroke-width="2.5" stroke-linejoin="round"/>
<rect x="98" y="146" width="108" height="14" rx="7" fill="url(#se4)" stroke="#8a97a3" stroke-width="1.5"/>
<rect x="148" y="92" width="7" height="56" fill="#fff"/>
<rect x="102" y="122" width="100" height="11" fill="#17120f"/><rect x="143" y="119" width="17" height="17" rx="2" fill="#f3bf4b" stroke="#7a5a10" stroke-width="2"/><rect x="148" y="124" width="7" height="7" fill="#17120f"/>
<path d="M106 100 L82 134" stroke="#a50f10" stroke-width="19" stroke-linecap="round"/><path d="M106 100 L82 134" stroke="#3a0406" stroke-width="1.5" opacity=".4"/><circle cx="78" cy="140" r="10" fill="#17120f" stroke="#000" stroke-width="1.5"/>
<path d="M198 100 L214 124" stroke="#a50f10" stroke-width="19" stroke-linecap="round"/><circle cx="216" cy="130" r="11" fill="#17120f" stroke="#000" stroke-width="1.5"/><path d="M208 126 h16 M209 131 h14" stroke="#3a3a3a" stroke-width="1.2"/>
<ellipse cx="150" cy="66" rx="27" ry="25" fill="url(#se3)" stroke="#6a3a22" stroke-width="2"/>
<path d="M122 66 C118 96 134 122 150 122 C166 122 182 96 178 66 C170 80 160 76 150 78 C140 76 130 80 122 66Z" fill="url(#se4)" stroke="#8a97a3" stroke-width="2"/>
<path d="M126 92 q6 8 12 0 M140 106 q6 8 12 0 M156 100 q6 8 12 0 M148 116 q5 6 10 0" fill="none" stroke="#aeb9c4" stroke-width="1.5" stroke-linecap="round"/>
<path d="M134 84 C140 90 160 90 166 84 C168 100 160 104 150 104 C140 104 132 100 134 84Z" fill="#2a0508" stroke="#3a1a1a" stroke-width="1.5"/>
<path d="M138 86 l3 8 l3 -7 M146 88 l3 9 l3 -8 M155 87 l3 8 l3 -7 M162 85 l2 6" fill="#fff" stroke="#bcc" stroke-width=".5"/>
<path d="M124 76 C132 70 144 74 150 78 C156 74 168 70 176 76 C170 86 160 82 150 80 C140 82 130 86 124 76Z" fill="url(#se4)" stroke="#8a97a3" stroke-width="1.5"/>
<ellipse cx="150" cy="72" rx="6" ry="5" fill="#d9605a" stroke="#6a2a22" stroke-width="1.2"/>
<ellipse cx="139" cy="62" rx="6" ry="4" fill="#ff2a1a"/><ellipse cx="161" cy="62" rx="6" ry="4" fill="#ff2a1a"/>
<ellipse cx="139" cy="62" rx="1.6" ry="3.6" fill="#200"/><ellipse cx="161" cy="62" rx="1.6" ry="3.6" fill="#200"/>
<ellipse cx="139" cy="62" rx="11" ry="8" fill="#ff2a1a" opacity=".25"/><ellipse cx="161" cy="62" rx="11" ry="8" fill="#ff2a1a" opacity=".25"/>
<path d="M126 50 L146 59 M174 50 L154 59" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M126 52 L146 61 M174 52 L154 61" stroke="#9aa6b2" stroke-width="1.5" stroke-linecap="round"/>
<path d="M122 52 C118 26 140 8 168 14 C186 18 198 34 200 50 C186 42 170 38 150 40 C140 42 130 46 122 52Z" fill="url(#se1)" stroke="#3a0406" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M186 30 C200 26 212 34 212 50 C204 44 196 42 190 42Z" fill="url(#se1)" stroke="#3a0406" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M116 54 C116 44 130 44 150 46 C170 44 186 44 188 54 C188 62 172 52 150 52 C130 52 116 62 116 54Z" fill="url(#se4)" stroke="#8a97a3" stroke-width="2"/>
<circle cx="210" cy="52" r="8" fill="url(#se4)" stroke="#8a97a3" stroke-width="2"/>
</svg>`;
}


// Papai Noel de verdade: realista, bondoso, barba branca volumosa, terno vermelho com pele,
// saco de presentes ao lado, bochechas rosadas. 240x220
export function santaGoodSvg() {
  return `<svg viewBox="0 0 240 220" ${X}><defs>
<linearGradient id="sg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8352a"/><stop offset=".6" stop-color="#c01616"/><stop offset="1" stop-color="#7a0a0a"/></linearGradient>
<radialGradient id="sg3" cx="50%" cy="38%" r="70%"><stop offset="0" stop-color="#ffd9bd"/><stop offset="1" stop-color="#e0a37e"/></radialGradient>
<linearGradient id="sg4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e4e9ee"/></linearGradient>
<linearGradient id="sg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a6a34"/><stop offset="1" stop-color="#5a3a18"/></linearGradient>
<radialGradient id="sg5" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#ffd36a" stop-opacity=".5"/><stop offset="1" stop-color="#ffd36a" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="120" cy="212" rx="98" ry="7" fill="#000" opacity=".3"/>
<ellipse cx="120" cy="90" rx="90" ry="90" fill="url(#sg5)"/>
<ellipse cx="186" cy="172" rx="36" ry="32" fill="url(#sg2)" stroke="#2a1606" stroke-width="2.5"/>
<path d="M166 150 C170 142 182 140 190 146" fill="none" stroke="#2a1606" stroke-width="2"/>
<path d="M60 206 C36 168 44 128 70 116 C82 110 102 110 112 116 C136 128 140 168 118 206Z" fill="url(#sg1)" stroke="#4a0808" stroke-width="2.5" stroke-linejoin="round"/>
<rect x="68" y="168" width="40" height="38" fill="#17120f" rx="3"/><rect x="82" y="168" width="12" height="38" fill="#2a2018"/>
<path d="M66 112 C78 120 100 120 112 112 C108 104 70 104 66 112Z" fill="#fff" stroke="#c3ccd6" stroke-width="1.5"/>
<circle cx="24" cy="100" r="2.6" fill="#fff6c0"/><circle cx="150" cy="70" r="2" fill="#fff6c0"/><circle cx="36" cy="60" r="1.8" fill="#fff6c0"/>
<path d="M90 168 C76 164 66 150 68 132 C78 140 84 148 94 150Z" fill="url(#sg3)" opacity=".9"/>
<ellipse cx="120" cy="150" rx="56" ry="54" fill="url(#sg1)" stroke="#4a0808" stroke-width="2.5"/>
<rect x="96" y="126" width="48" height="52" rx="8" fill="url(#sg4)" stroke="#9aa6b2" stroke-width="1.5"/>
<rect x="104" y="150" width="32" height="14" rx="3" fill="#f3bf4b" stroke="#7a5a10" stroke-width="2"/><rect x="117" y="154" width="6" height="6" fill="#7a5a10"/>
<ellipse cx="120" cy="102" rx="40" ry="38" fill="url(#sg3)" stroke="#8a5a30" stroke-width="2"/>
<ellipse cx="100" cy="112" rx="9" ry="6" fill="#ff9a8a" opacity=".55"/><ellipse cx="140" cy="112" rx="9" ry="6" fill="#ff9a8a" opacity=".55"/>
<path d="M60 120 C44 148 54 178 86 190 C72 172 64 148 70 120Z" fill="url(#sg4)" stroke="#c3ccd6" stroke-width="1.6"/>
<path d="M180 120 C196 148 186 178 154 190 C168 172 176 148 170 120Z" fill="url(#sg4)" stroke="#c3ccd6" stroke-width="1.6"/>
<path d="M66 128 C50 158 62 186 94 196 C120 204 150 200 168 188 C148 196 118 198 98 190 C70 180 60 156 72 130Z" fill="url(#sg4)" stroke="#c3ccd6" stroke-width="1.6"/>
<path d="M78 180 q10 10 20 2 M100 192 q10 10 20 2 M124 190 q10 10 20 2" fill="none" stroke="#c3ccd6" stroke-width="1.4" stroke-linecap="round"/>
<ellipse cx="120" cy="122" rx="7" ry="5.5" fill="#f0a884" stroke="#8a5a30" stroke-width="1.2"/>
<path d="M88 90 L104 96 M152 90 L136 96" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M88 92 L104 97 M152 92 L136 97" stroke="#d8dee4" stroke-width="1.5" stroke-linecap="round"/>
<ellipse cx="96" cy="97" rx="5" ry="4" fill="#fff"/><ellipse cx="144" cy="97" rx="5" ry="4" fill="#fff"/>
<circle cx="97" cy="97.5" r="2.8" fill="#2a6ad8"/><circle cx="143" cy="97.5" r="2.8" fill="#2a6ad8"/><circle cx="97" cy="97.5" r="1.3" fill="#000"/><circle cx="143" cy="97.5" r="1.3" fill="#000"/>
<circle cx="96" cy="96" r=".9" fill="#fff"/><circle cx="142" cy="96" r=".9" fill="#fff"/>
<path d="M76 72 C72 46 92 26 120 28 C148 26 168 46 164 72 C150 58 136 52 120 54 C104 52 90 58 76 72Z" fill="url(#sg1)" stroke="#4a0808" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M70 76 C70 64 92 62 120 64 C148 62 170 64 170 76 C170 86 148 74 120 74 C92 74 70 86 70 76Z" fill="url(#sg4)" stroke="#9aa6b2" stroke-width="2"/>
<circle cx="166" cy="48" r="10" fill="url(#sg4)" stroke="#9aa6b2" stroke-width="2"/>
<path d="M98 64 q22 10 44 0" stroke="#fff" stroke-width="0" fill="none"/>
</svg>`;
}
