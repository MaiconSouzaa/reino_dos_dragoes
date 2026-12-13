// Regras e dados do Reino dos Dragões. Tudo aqui é lógica pura, sem tela.

export const BETS = [1, 2, 3, 5, 10, 15, 20, 30, 50, 75, 100, 150, 200, 250];
// Quanto mais avançada a vila, mais escudos você pode guardar (3 até 10)
export const shieldMax = (g: { lvl: number }) => Math.min(10, 3 + Math.floor(g.lvl / 2));
export const SHIELD_MS = 3 * 36e5;
export const MAX_ENERGY = 300;
// A energia máxima cresce 10 a cada vila concluída (limite 600)
export const maxEnergy = (g: { lvl: number; tal?: Record<string, number>; city?: Record<string, number> }) => Math.min(760, MAX_ENERGY + 10 * g.lvl + 15 * (g.tal?.vigor || 0) + 10 * (g.city?.fonte || 0));
export const REGEN_MS = 60000; // 1 energia por minuto

export const SYM = {
  coin: '🪙',
  sword: '⚔️',
  hammer: '🔨',
  shield: '🛡️',
  bolt: '⚡',
  egg: '🥚',
  dragon: '🐲',
};
export type Sym = keyof typeof SYM;

export const WORLDS = [
  { n: 'Vale Verde', c: '#2f7d4f', e: ['🏠', '🌾', '🌉', '🗼', '🐴'] },
  { n: 'Pico Gelado', c: '#3f86ad', e: ['🛖', '⛏️', '🏔️', '🏰', '🦌'] },
  { n: 'Vulcão Rubro', c: '#b8452f', e: ['🏯', '⚒️', '🌋', '🔥', '🦎'] },
  { n: 'Reino das Nuvens', c: '#7b72c9', e: ['🕌', '☁️', '🌈', '🏛️', '🦅'] },
  { n: 'Cripta Sombria', c: '#4b4358', e: ['⚰️', '🕸️', '🌑', '💀', '🦇'] },
  { n: 'Ilha de Cristal', c: '#1fa89a', e: ['🏡', '💎', '🌉', '🏝️', '🐢'] },
  { n: 'Deserto Dourado', c: '#c8923a', e: ['🏺', '⛏️', '🌉', '🔺', '🐪'] },
  { n: 'Pântano Sombrio', c: '#4a6a3a', e: ['🛖', '🧪', '🌉', '🗼', '🐊'] },
  { n: 'Reino Submarino', c: '#2a7ab0', e: ['🐚', '⚓', '🌉', '🏰', '🐙'] },
  { n: 'Cidade Voadora', c: '#8a8ad0', e: ['🏠', '⚙️', '🌈', '🗼', '🦅'] },
  { n: 'Floresta Encantada', c: '#6a3aa0', e: ['🍄', '🔮', '🌉', '🧙', '🦄'] },
  { n: 'Vila de Natal', c: '#c8323a', e: ['🎄', '🎁', '🛷', '⛄', '🦌'] },
  { n: 'Aurora Boreal', c: '#2a8a9a', e: ['🛖', '🔭', '🌉', '🏯', '🐺'] },
  { n: 'Base Estelar', c: '#3a2a7a', e: ['🛸', '🔋', '🌉', '🚀', '👽'] },
  { n: 'Selva Antiga', c: '#2f7a2a', e: ['🛖', '🍃', '🌉', '🗿', '🦜'] },
  { n: 'Ilhas Flutuantes', c: '#4a90d8', e: ['🏡', '☁️', '🌉', '🏰', '🦅'] },
  { n: 'Reino de Cristal', c: '#9a5ad8', e: ['💎', '🔮', '🌉', '🏯', '🦄'] },
  { n: 'Vulcão Negro', c: '#c8421a', e: ['🛖', '🌋', '🌉', '🏯', '🔥'] },
];
// Ordem em que as vilas aparecem (a vila de Natal vem logo no começo)
export const WORLD_ORDER = [0, 11, 6, 1, 7, 2, 8, 3, 9, 4, 10, 5, 12, 13, 14, 15, 16, 17];
export const wIdx = (lvl: number) => WORLD_ORDER[lvl % WORLD_ORDER.length];
export const BN = ['Casa', 'Oficina', 'Ponte', 'Torre', 'Estábulo'];
const BASE = [900, 1600, 2600, 4200, 6400];

export const PETS = [
  { id: 'raposa', n: 'Raposa Lunar', e: '🦊', d: '+12% de moedas nos saques, por nível' },
  { id: 'lobo', n: 'Lobo Cinzento', e: '🐺', d: '+12% de moedas nos ataques, por nível' },
  { id: 'coruja', n: 'Coruja Sábia', e: '🦉', d: 'A energia volta 10% mais rápido, por nível' },
  { id: 'urso', n: 'Urso Pardo', e: '🐻', d: '+8% de moedas nos giros, por nível' },
  { id: 'tigre', n: 'Tigre de Fogo', e: '🐯', d: '+10% de moedas nos ataques, por nível' },
  { id: 'leao', n: 'Leão Dourado', e: '🦁', d: '+10% de moedas nos saques, por nível' },
  { id: 'panda', n: 'Panda Zen', e: '🐼', d: 'A energia volta 8% mais rápido, por nível' },
  { id: 'filhote', n: 'Filhote de Dragão', e: '🐲', d: '+8% de moedas nos giros, por nível' },
  { id: 'coelho', n: 'Coelho Veloz', e: '🐰', d: 'Os passos do mapa voltam 10% mais rápido, por nível' },
  { id: 'tartaruga', n: 'Tartaruga Anciã', e: '🐢', d: 'Os escudos voltam 12% mais rápido, por nível' },
  { id: 'pinguim', n: 'Pinguim Natalino', e: '🐧', d: '+10% de dano no Papai Noel, por nível' },
  { id: 'fenix', n: 'Fênix', e: '🦅', d: 'Os ovos da caverna chocam 10% mais rápido, por nível' },
];

export const DRAGONS = [
  { id: 'ember', n: 'Ember', el: 'Brasa', col: '#ff7a3c', f: 5, k: 3, c: 2500 },
  { id: 'glacius', n: 'Glacius', el: 'Gelo', col: '#5cc8ff', f: 8, k: 6, c: 9000 },
  { id: 'verdia', n: 'Verdia', el: 'Floresta', col: '#6fd36a', f: 12, k: 10, c: 24000 },
  { id: 'tempestra', n: 'Tempestra', el: 'Tempestade', col: '#b9a6ff', f: 16, k: 14, c: 60000 },
  { id: 'nyx', n: 'Nyx', el: 'Sombra', col: '#c06bd1', f: 22, k: 20, c: 140000 },
  { id: 'solara', n: 'Solara', el: 'Sol', col: '#ffd24a', f: 28, k: 26, c: 300000 },
  { id: 'mares', n: 'Marés', el: 'Maré', col: '#2a7aff', f: 34, k: 32, c: 500000 },
  { id: 'cinza', n: 'Cinzas', el: 'Cinza', col: '#9a9aa8', f: 40, k: 38, c: 900000 },
  { id: 'rubi', n: 'Rubi', el: 'Rubi', col: '#e0115f', f: 48, k: 46, c: 1600000 },
  { id: 'eclipse', n: 'Eclipse', el: 'Eclipse', col: '#7a2ad0', f: 60, k: 58, c: 3000000 },
  { id: 'aurora', n: 'Aurora', el: 'Aurora', col: '#4de8c8', f: 72, k: 70, c: 5000000 },
  { id: 'magmor', n: 'Magmor', el: 'Magma', col: '#d03a1a', f: 86, k: 84, c: 9000000 },
  { id: 'lunaris', n: 'Lunaris', el: 'Lua', col: '#2a2f55', f: 100, k: 98, c: 15000000 },
  { id: 'celeste', n: 'Celeste', el: 'Sol Divino', col: '#f4f1ff', f: 120, k: 118, c: 25000000 },
];

export const SETS = ['Montanhas', 'Bestiário', 'Dragões', 'Relíquias', 'Reinos', 'Míticos', 'Elementos', 'Natal', 'Heróis'];
export const CARDS = [
  { id: 'm1', n: 'Pico Gelado', e: '🏔️', s: 0 },
  { id: 'm2', n: 'Vulcão Rubro', e: '🌋', s: 0 },
  { id: 'm3', n: 'Cume das Nuvens', e: '☁️', s: 0 },
  { id: 'm4', n: 'Garganta Sombria', e: '🌑', s: 0 },
  { id: 'b1', n: 'Raposa', e: '🦊', s: 1 },
  { id: 'b2', n: 'Lobo', e: '🐺', s: 1 },
  { id: 'b3', n: 'Coruja', e: '🦉', s: 1 },
  { id: 'b4', n: 'Urso', e: '🐻', s: 1 },
  { id: 'b5', n: 'Tigre', e: '🐯', s: 1 },
  { id: 'b6', n: 'Leão', e: '🦁', s: 1 },
  { id: 'b7', n: 'Panda', e: '🐼', s: 1 },
  { id: 'b8', n: 'Filhote', e: '🐲', s: 1 },
  { id: 'd1', n: 'Ember', e: '🔥', s: 2 },
  { id: 'd2', n: 'Glacius', e: '❄️', s: 2 },
  { id: 'd3', n: 'Verdia', e: '🌿', s: 2 },
  { id: 'd4', n: 'Nyx', e: '🌙', s: 2 },
  { id: 'd5', n: 'Solara', e: '☀️', s: 2 },
  { id: 'r1', n: 'Coroa Real', e: '👑', s: 3 },
  { id: 'r2', n: 'Espada Lendária', e: '🗡️', s: 3 },
  { id: 'r3', n: 'Cálice Dourado', e: '🏆', s: 3 },
  { id: 'r4', n: 'Mapa do Tesouro', e: '🗺️', s: 3 },
  { id: 'r5', n: 'Cristal Arcano', e: '🔮', s: 3 },
  { id: 'r6', n: 'Grimório', e: '📖', s: 3 },
  { id: 'k1', n: 'Vale Verde', e: '🌳', s: 4 },
  { id: 'k2', n: 'Ilha de Cristal', e: '🏝️', s: 4 },
  { id: 'k3', n: 'Cripta Sombria', e: '💀', s: 4 },
  { id: 'k4', n: 'Castelo Real', e: '🏰', s: 4 },
  { id: 'k5', n: 'Reino das Nuvens', e: '🌈', s: 4 },
  { id: 'c1', n: 'Fênix', e: '🦅', s: 5 },
  { id: 'c2', n: 'Hidra', e: '🐍', s: 5 },
  { id: 'c3', n: 'Unicórnio', e: '🦄', s: 5 },
  { id: 'c4', n: 'Kraken', e: '🐙', s: 5 },
  { id: 'c5', n: 'Golem', e: '🗿', s: 5 },
  { id: 'e1', n: 'Fogo', e: '🔥', s: 6 }, { id: 'e2', n: 'Água', e: '💧', s: 6 }, { id: 'e3', n: 'Terra', e: '🌍', s: 6 },
  { id: 'e4', n: 'Ar', e: '🌪️', s: 6 }, { id: 'e5', n: 'Luz', e: '✨', s: 6 }, { id: 'e6', n: 'Trevas', e: '🌑', s: 6 },
  { id: 'x1', n: 'Papai Noel', e: '🎅', s: 7 }, { id: 'x2', n: 'Rena', e: '🦌', s: 7 }, { id: 'x3', n: 'Boneco de Neve', e: '⛄', s: 7 },
  { id: 'x4', n: 'Presente', e: '🎁', s: 7 }, { id: 'x5', n: 'Sino', e: '🔔', s: 7 }, { id: 'x6', n: 'Árvore', e: '🎄', s: 7 },
  { id: 'h1', n: 'Guerreiro', e: '⚔️', s: 8 }, { id: 'h2', n: 'Arqueira', e: '🏹', s: 8 }, { id: 'h3', n: 'Mago', e: '🧙', s: 8 },
  { id: 'h4', n: 'Paladino', e: '🛡️', s: 8 }, { id: 'h5', n: 'Ladino', e: '🗡️', s: 8 }, { id: 'h6', n: 'Elfa', e: '🧝', s: 8 },
];

export const DAILY = [
  { id: 'spin', t: 'Gire 20 vezes', n: 20, r: { energy: 15 } },
  { id: 'attack', t: 'Ataque 3 vilas', n: 3, r: { coins: 1500, sc: true } },
  { id: 'build', t: 'Melhore 2 construções', n: 2, r: { gems: 3 } },
  { id: 'raid', t: 'Faça 2 saques', n: 2, r: { treats: 2 } },
  { id: 'frag', t: 'Ache 3 fragmentos de ovo', n: 3, r: { gems: 2 } },
];

export const STREAK = [
  { t: '15 energia', r: { energy: 15 } },
  { t: '2.000 moedas', r: { coins: 2000, sc: true } },
  { t: '5 gemas', r: { gems: 5 } },
  { t: '3 petiscos', r: { treats: 3 } },
  { t: '30 energia', r: { energy: 30 } },
  { t: '2 cartas', r: { chest: 2 } },
  { t: 'Ovo de dragão', r: { gems: 25, frag: 3 } },
];

const WHEEL = [
  { t: '800 moedas', r: { coins: 800, sc: true } },
  { t: '10 energia', r: { energy: 10 } },
  { t: '3 gemas', r: { gems: 3 } },
  { t: '2 petiscos', r: { treats: 2 } },
  { t: '1 fragmento de ovo', r: { frag: 1 } },
  { t: '1 escudo', r: { shield: 1 } },
  { t: '1 carta', r: { chest: 1 } },
  { t: '3.000 moedas', r: { coins: 3000, sc: true } },
];

const RIVALS = ['Brutus', 'Lyra', 'Kael', 'Mira', 'Thorn', 'Zara', 'Orin', 'Nala', 'Drogo', 'Sana'];

export type Game = {
  coins: number;
  gems: number;
  energy: number;
  eT: number;
  lvl: number;
  b: number[];
  shield: number;
  sT: number;
  mile: number[];
  bet: number;
  pets: Record<string, { l: number; x: number }>;
  active: string | null;
  active2: string | null;
  treats: number;
  cards: Record<string, number>;
  setsClaimed: number[];
  dragons: string[];
  dq: { f: number; k: number; paid: boolean };
  streak: number;
  lastClaim: string;
  daily: { date: string; p: Record<string, number>; c: Record<string, boolean> };
  wheelT: number;
  chestT: number;
  pt: number;
  last: number;
  spins: number;
  welcome: boolean;
  meter: number;
  revenge: string;
  tower: { wk: string; floor: number; dmg: number };
  stats: { attacks: number };
  ach: string[];
  mute: boolean;
  dealDay: string;
  rankWk: string;
  name: string;
  friends: string[];
  arena: { tix: number; t: number; wins: number; streak: number; cup: number };
  scratchT: number;
  ess: number;
  gear: Record<string, number>;
  skins: string[];
  sea: { id: string; tok: number; got: number[] };
  dm: { d: string; p: Record<string, number>; c: string[]; all: boolean; streak: number; ld: string };
  cas: { d: string; n: number; run: null | { pot: number; card: number; n: number } };
  fly: { d: string; n: number; best: number };
  lang: string;
  tpl: { runes: Record<string, number>; orac: string; mine: { lv: number; t: number } };
  clan: { wk: string; s0: number; a0: number; got: number[]; name: string };
  dg: { best: number; run: null | { room: number; hp: number; maxhp: number; fid: string; buffs: Record<string, number>; offer: string[]; log: string; won: number }; };
  city: Record<string, number>;
  saga: { ch: number; picks: number[] };
  comp: { t: number };
  trade: { d: string; n: number };
  light: boolean;
  camp: number[];
  nur: { a: string; b: string; t: number } | null;
  hy: { id: string; n: string; col: string; el: string; pow: number }[];
  cofre: number;
  quiz: { d: string; i: number; ok: number };
  boss: { wk: string; dmg: number; hits: number; t: number; got: number[] };
  bossMsg: string;
  nest: Record<string, { f: number; p: number; c: number; xp: number }>;
  tal: Record<string, number>;
  shop2: { d: string; b: string[] };
  fish: { n: number; t: number };
  stat: { fish: number; flip: number; boss: number };
  title: string;
  dice: { n: number; t: number; pos: number; laps: number };
  sq: string[];
  real: boolean;
  skinOf: Record<string, string>;
  pass: { sk: string; xp: number; free: number[]; vip: boolean; got: number[] };
  tour: { wk: string; pts: number };
  tourMsg: string;
  memT: number;
  dev: Record<string, number>;
  garden: { k: number; t: number }[];
  story: number;
  tut: boolean;
  items: Record<string, number>;
  luck: number;
  maps: Record<string, { seed: number; open: number[]; n: number }>;
  cav: string;
  baus: { k: number; t: number }[];
  mina: { n: number; t: number };
  exp: { k: number; t: number }[];
  map: { seed: number; open: number[]; steps: number; t: number; n: number };
  xmas: boolean;
  noel: { lvl: number; dmg: number };
  santa: { hug: string; streak: number };
  xmap: { seed: number; open: number[]; n: number };
  cave: { torch: number; t: number; depth: number; bag: string[]; inc: { d: string; t: number }[]; dr: string[]; pt: number };
};

export const MINA_MAX = 15, MINA_MS = 45000;
export const STEP_MAX = 12, STEP_MS = 90000, TORCH_MAX = 6, TORCH_MS = 8 * 6e4;
export const stepMs = (g: any) => STEP_MS * (1 - 0.1 * pb(g, 'coelho'));
export function newGame(): Game {
  const now = Date.now();
  return {
    coins: 5000, gems: 20, energy: 300, eT: now, lvl: 0, b: [0, 0, 0, 0, 0],
    shield: 1, sT: now, mile: [], bet: 1, pets: { raposa: { l: 1, x: 0 } }, active: 'raposa', active2: null, treats: 3,
    cards: {}, setsClaimed: [], dragons: [], dq: { f: 0, k: 0, paid: false },
    streak: 0, lastClaim: '', daily: { date: '', p: {}, c: {} },
    wheelT: 0, chestT: 0, pt: now, last: now, spins: 0, welcome: true, meter: 0, revenge: '',
    tower: { wk: '', floor: 0, dmg: 0 }, stats: { attacks: 0 }, ach: [], mute: false, dealDay: '', rankWk: '', name: '', friends: [], arena: { tix: 5, t: Date.now(), wins: 0, streak: 0, cup: 0 }, scratchT: 0, ess: 0, gear: {}, skins: [], sea: { id: '', tok: 0, got: [] }, dm: { d: '', p: {}, c: [], all: false, streak: 0, ld: '' }, cas: { d: '', n: 0, run: null }, fly: { d: '', n: 0, best: 0 }, lang: 'pt', tpl: { runes: {}, orac: '', mine: { lv: 1, t: Date.now() } }, clan: { wk: '', s0: 0, a0: 0, got: [], name: 'Asas de Fogo' }, dg: { best: 0, run: null }, city: {}, saga: { ch: 0, picks: [] }, comp: { t: 0 }, trade: { d: '', n: 0 }, light: false, camp: [], nur: null, hy: [], cofre: 0, quiz: { d: '', i: 0, ok: 0 }, boss: { wk: '', dmg: 0, hits: 5, t: now, got: [] }, bossMsg: '', nest: {}, tal: {}, shop2: { d: '', b: [] }, fish: { n: 5, t: now }, stat: { fish: 0, flip: 0, boss: 0 }, title: 'novato', dice: { n: 8, t: now, pos: 0, laps: 0 }, sq: [], real: true, skinOf: {}, pass: { sk: '', xp: 0, free: [], vip: false, got: [] }, tour: { wk: '', pts: 0 }, tourMsg: '', memT: 0, dev: {}, garden: [{ k: -1, t: 0 }, { k: -1, t: 0 }, { k: -1, t: 0 }, { k: -1, t: 0 }], story: 0, tut: false, items: { pocao: 2, bussola: 1 }, luck: 0, maps: {}, cav: 'cristal',
    baus: [{ k: 0, t: 0 }, { k: 0, t: now + 15 * 6e4 }, { k: 1, t: now + 60 * 6e4 }, { k: 2, t: now + 180 * 6e4 }],
    mina: { n: MINA_MAX, t: now }, exp: [{ k: -1, t: 0 }, { k: -1, t: 0 }, { k: -1, t: 0 }],
    map: { seed: Math.floor(Math.random() * 1e6), open: [], steps: STEP_MAX, t: now, n: 0 },
    xmas: true, noel: { lvl: 0, dmg: 0 }, santa: { hug: '', streak: 0 }, xmap: { seed: Math.floor(Math.random() * 1e6), open: [], n: 0 },
    cave: { torch: TORCH_MAX, t: now, depth: 0, bag: [], inc: [{ d: '', t: 0 }, { d: '', t: 0 }], dr: [], pt: now },
  };
}

export const clone = <T,>(o: T): T => JSON.parse(JSON.stringify(o));
export const fmt = (n: number) =>
  n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e4 ? (n / 1e3).toFixed(1) + 'K' : Math.floor(n).toLocaleString('pt-BR');
export const clock = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
  const p = (x: number) => String(x).padStart(2, '0');
  return h > 0 ? `${h}h ${p(m)}m` : `${m}:${p(r)}`;
};

export const scale = (g: Game) => 1 + g.lvl * 1.2;
// Festa do Dragão: sábado e domingo, todas as moedas de giro, ataque e saque valem +50%
// Hora Dourada: moedas +50% às 12h e às 19h (por 1 hora), somando com o fim de semana
export const GOLDEN = [12, 19];
export const goldenNow = (d = new Date()) => GOLDEN.includes(d.getHours());
export const nextGolden = (d = new Date()): number => {
  const t = new Date(d); t.setMinutes(0, 0, 0);
  for (let i = 1; i <= 24; i++) { const x = new Date(t.getTime() + i * 36e5); if (GOLDEN.includes(x.getHours())) return x.getTime(); }
  return 0;
};
export const FLASH_H = [10, 15, 21];
export const FLASH = [
  { id: 'chuva', n: 'Chuva de Moedas', e: '🌧️', d: 'Moedas ×2 nos giros!' },
  { id: 'dados', n: 'Frenesi dos Dados', e: '🎲', d: 'Jogar dados não gasta dados!' },
  { id: 'arena', n: 'Duelo Relâmpago', e: '⚔️', d: 'Batalhas da Arena não gastam ingresso!' },
];
export const flashNow = (d = new Date()) => {
  if (!FLASH_H.includes(d.getHours()) || d.getMinutes() >= 30) return null;
  const doy = Math.floor((d.getTime() - new Date(d.getFullYear(), 0, 0).getTime()) / 864e5);
  return { ...FLASH[(doy + d.getHours()) % 3], endsIn: (30 - d.getMinutes()) * 60000 - d.getSeconds() * 1000 };
};
export const nextFlash = (d = new Date()): number => {
  const t = new Date(d); t.setSeconds(0, 0);
  for (let i = 0; i <= 24 * 60; i += 1) { const x = new Date(t.getTime() + i * 60000); if (FLASH_H.includes(x.getHours()) && x.getMinutes() === 0 && x.getTime() > d.getTime()) return x.getTime(); }
  return 0;
};
export const eventBoost = () => ([0, 6].includes(new Date().getDay()) ? 1.5 : 1) * (goldenNow() ? 1.5 : 1) * (flashNow()?.id === 'chuva' ? 2 : 1);
export const runeLv = (g: Game) => Object.values(g.tpl?.runes || {}).reduce((a, b) => a + b, 0);
export const dmult = (g: Game) => (1 + 0.1 * g.dragons.length + 0.02 * runeLv(g)) * eventBoost();
export const pb = (g: Game, id: string) => (g.active === id || g.active2 === id ? g.pets[id]?.l ?? 0 : 0);
// Dois mascotes equipados ao mesmo tempo: cada um dá o seu próprio bônus
export function equip(g: Game, id: string, slot: 1 | 2) {
  const other = slot === 1 ? 'active2' : 'active', mine = slot === 1 ? 'active' : 'active2';
  if (g[other] === id) g[other] = g[mine];
  g[mine] = id;
}
export function unequip2(g: Game) { g.active2 = null; }
export const world = (g: Game) => WORLDS[wIdx(g.lvl)];
export const era = (g: Game) => Math.floor(g.lvl / 5) + 1;

export function dayKey(off = 0) {
  const d = new Date(Date.now() + off * 864e5);
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

// Devolve a energia que voltou com o tempo (também funciona com o app fechado)
export function tick(g: Game) {
  const now = Date.now();
  tourRoll(g); clanRoll(g);
  bossRoll(g);
  // um escudo grátis a cada 3 horas, até o limite do nível
  const sm = shieldMax(g);
  if (!g.sT || g.shield >= sm) g.sT = now;
  else { const sms = SHIELD_MS * (1 - 0.12 * pb(g, 'tartaruga')); while (g.shield < sm && now - g.sT >= sms) { g.shield++; g.sT += sms; } }
  const me = maxEnergy(g);
  if (g.energy >= me) { g.eT = now; return; }
  const reg = REGEN_MS * (1 - 0.1 * pb(g, 'coruja') - 0.08 * pb(g, 'panda'));
  while (g.energy < me && now - g.eT >= reg) { g.energy++; g.eT += reg; }
  if (g.energy >= me) g.eT = now;
}
export const nextEnergyIn = (g: Game) => REGEN_MS * (1 - 0.1 * pb(g, 'coruja') - 0.08 * pb(g, 'panda')) - (Date.now() - g.eT);

export function daily(g: Game) {
  const k = dayKey();
  if (g.daily.date !== k) g.daily = { date: k, p: {}, c: {} };
  return g.daily;
}
export const mission = (g: Game, id: string, n = 1) => { const d = daily(g); d.p[id] = (d.p[id] || 0) + n; };

export function drawCard(g: Game) {
  const c = CARDS[Math.floor(Math.random() * CARDS.length)];
  g.cards[c.id] = (g.cards[c.id] || 0) + 1;
  return c;
}

export function grant(g: Game, r: any): string {
  const t: string[] = [];
  if (r.coins) { const n = Math.round(r.coins * (r.sc ? scale(g) : 1) * (1 + 0.04 * (g.tal?.ouro || 0)) * (1 + 0.03 * (g.city?.mercado || 0))); g.coins += n; t.push(fmt(n) + ' moedas'); }
  if (r.gems) { g.gems += r.gems; t.push(r.gems + ' gemas'); }
  if (r.energy) { g.energy += r.energy; t.push(r.energy + ' de energia'); }
  if (r.ess) { g.ess += r.ess; t.push('🔮 ' + r.ess + ' de essência'); }
  if (r.dice) { g.dice.n += r.dice; t.push(r.dice + ' dados'); }
  if (r.treats) { g.treats += r.treats; t.push(r.treats + ' petiscos'); }
  if (r.frag) { g.dq.f += r.frag; mission(g, 'frag', r.frag); t.push(r.frag + ' fragmento(s) de ovo'); }
  if (r.shield) { g.shield = Math.min(shieldMax(g), g.shield + r.shield); t.push('1 escudo'); }
  if (r.chest) { for (let i = 0; i < r.chest; i++) t.push('carta ' + drawCard(g).n); }
  return t.join(', ');
}

// ---------- Giro ----------
const KEYS = Object.keys(SYM) as Sym[];
export type SpinOut = { syms: Sym[]; kind: 'none' | Sym };

export function spinStart(g: Game): SpinOut | null {
  tick(g);
  if (g.energy < g.bet) return null;
  g.energy -= g.bet;
  g.spins++;
  passXp(g, 1); dmProg(g, 'spin'); seaTok(g, 1);
  g.meter += g.bet;
  mission(g, 'spin', 1);
  const r = Math.random() * 100;
  const table: [number, SpinOut['kind']][] = [
    [38, 'none'], [14, 'coin'], [9, 'sword'], [9, 'hammer'], [8, 'shield'], [9, 'bolt'], [8, 'egg'], [5, 'dragon'],
  ];
  let acc = 0, kind: SpinOut['kind'] = 'none';
  for (const [w, k] of table) { acc += w; if (r < acc) { kind = k; break; } }
  let syms: Sym[];
  if (kind === 'none') {
    do { syms = [0, 1, 2].map(() => KEYS[Math.floor(Math.random() * KEYS.length)]); }
    while (syms[0] === syms[1] && syms[1] === syms[2]);
  } else syms = [kind, kind, kind];
  return { syms, kind };
}

export const METER_MAX = 40;
// Medidor do Ninho: cada giro enche o medidor; ao completar, ganha fragmentos e gemas
export function spinFinish(g: Game, o: SpinOut): { text: string; next?: 'attack' | 'raid' } {
  const c0 = g.coins;
  const r = spinResolve(g, o);
  if (g.coins > c0) g.cofre = Math.min(cofreMax(g), g.cofre + Math.round((g.coins - c0) * 0.1 * (1 + 0.05 * (g.city.cofre || 0))));
  if (g.meter >= METER_MAX) {
    g.meter -= METER_MAX; g.dq.f += 2; g.gems += 2; mission(g, 'frag', 2);
    r.text += ' · Ninho completo! +2 fragmentos e +2 gemas';
  }
  return r;
}

function spinResolve(g: Game, o: SpinOut): { text: string; next?: 'attack' | 'raid' } {
  const lk = g.luck > 0 ? 2 : 1; if (g.luck > 0) g.luck--;
  const m = scale(g) * g.bet * dmult(g) * lk;
  const urso = 1 + 0.08 * pb(g, 'urso') + 0.08 * pb(g, 'filhote');
  switch (o.kind) {
    case 'coin': { const n = Math.round(600 * m * urso * (1 + Math.random())); g.coins += n; return { text: `Três moedas! +${fmt(n)}` }; }
    case 'sword': return { text: 'Três espadas! Hora de atacar!', next: 'attack' };
    case 'hammer': return { text: 'Três martelos! Hora do saque!', next: 'raid' };
    case 'shield': g.shield = Math.min(shieldMax(g), g.shield + 1); return { text: 'Escudo novo! Sua vila está mais segura.' };
    case 'bolt': { const n = 8 * g.bet; g.energy += n; return { text: `Raio de energia! +${n}` }; }
    case 'egg': return { text: 'Fragmentos de ovo: ' + grant(g, { frag: 2 }) };
    case 'dragon': { const n = Math.round(3000 * m * urso); g.coins += n; g.gems += 3; g.dq.f += 3; mission(g, 'frag', 3); return { text: `JACKPOT DE DRAGÕES! +${fmt(n)} moedas, 3 gemas, 3 fragmentos` + towerHit(g, 2) }; }
    default: {
      const n = Math.round(120 * m * urso); g.coins += n;
      let extra = '';
      if (Math.random() < 0.06) { g.treats++; extra = ' e 1 petisco'; }
      return { text: `Quase! +${fmt(n)} moedas${extra}` };
    }
  }
}

// ---------- Ataque e saque ----------
export type Attack = { rival: string; shielded: boolean; picks: number[] };
export function makeAttack(g: Game): Attack {
  const picks = [0, 1, 2, 3, 4].sort(() => Math.random() - 0.5).slice(0, 3);
  const rival = g.revenge || RIVALS[Math.floor(Math.random() * RIVALS.length)];
  return { rival, shielded: g.revenge ? false : Math.random() < 0.3, picks };
}
export function resolveAttack(g: Game, a: Attack): string {
  if (a.shielded) return `O escudo de ${a.rival} bloqueou! Sem prêmio desta vez.`;
  let n = Math.round(700 * scale(g) * g.bet * (1 + 0.12 * pb(g, 'lobo') + 0.1 * pb(g, 'tigre')) * dmult(g));
  const rev = !!g.revenge; if (rev) { n *= 2; g.revenge = ''; }
  g.coins += n; g.dq.k++; mission(g, 'attack', 1); g.stats.attacks++;
  return `${rev ? 'VINGANÇA! ' : ''}Vila de ${a.rival} atacada! +${fmt(n)} moedas` + towerHit(g, 1);
}

export type Prize = { c?: number; g?: number };
export function makeRaid(g: Game): Prize[] {
  const m = scale(g) * g.bet * (1 + 0.12 * pb(g, 'raposa') + 0.1 * pb(g, 'leao')) * dmult(g);
  const p: Prize[] = [{ c: Math.round(2500 * m) }, { c: Math.round(1200 * m) }, { c: Math.round(600 * m) }, { c: Math.round(600 * m) }, { g: 2 }, {}];
  return p.sort(() => Math.random() - 0.5);
}
export function applyPrize(g: Game, p: Prize): string {
  if (p.c) { g.coins += p.c; return `+${fmt(p.c)} moedas`; }
  if (p.g) { g.gems += p.g; return `+${p.g} gemas`; }
  return 'Só terra...';
}
export const raidDone = (g: Game) => mission(g, 'raid', 1);

// ---------- Vila ----------
export const cost = (g: Game, i: number) => Math.round((BASE[i] * (1 + g.lvl * 1.6) * (1 + g.b[i] * 0.55)) / 10) * 10;
export function upgrade(g: Game, i: number): string | null {
  if (g.b[i] >= 5) return null;
  const c = cost(g, i);
  if (g.coins < c) return 'Moedas insuficientes.';
  g.coins -= c; g.b[i]++; mission(g, 'build', 1);
  if (g.b.every((x) => x >= 5)) {
    g.lvl++; g.b = [0, 0, 0, 0, 0]; g.gems += 8; g.energy = Math.max(g.energy, maxEnergy(g)); g.shield = Math.min(shieldMax(g), g.shield + 1); g.coins += Math.round(2000 * scale(g));
    return `Vila completa! Bem-vindo a ${world(g).n}. +8 gemas e um bônus de moedas.`;
  }
  return 'Construção melhorada!';
}

// ---------- Dragões ----------
export const currentDragon = (g: Game) => DRAGONS[g.dragons.length] ?? null;
export function payKey(g: Game): string {
  const d = currentDragon(g);
  if (!d || g.dq.paid) return '';
  if (g.coins < d.c) return 'Moedas insuficientes para a chave.';
  g.coins -= d.c; g.dq.paid = true; return 'Chave da jaula forjada!';
}
export function canRescue(g: Game) {
  const d = currentDragon(g);
  return !!d && g.dq.f >= d.f && g.dq.k >= d.k && g.dq.paid;
}
export function rescue(g: Game): string {
  const d = currentDragon(g);
  if (!d || !canRescue(g)) return '';
  g.dragons.push(d.id); g.gems += 10; drawCard(g); drawCard(g);
  g.dq = { f: 0, k: 0, paid: false };
  return `${d.n} foi resgatado! Ganhou +10% de moedas, 10 gemas e 2 cartas.`;
}
export const patrolAmount = (g: Game) =>
  Math.floor((Math.min(Date.now() - g.pt, 8 * 36e5) / 36e5) * g.dragons.length * 500 * scale(g));
export function collectPatrol(g: Game): number {
  const n = patrolAmount(g); g.coins += n; g.pt = Date.now(); return n;
}

// ---------- Bichos ----------
export const petNeed = (l: number) => l * 3;
export function feed(g: Game, id: string): string {
  const p = g.pets[id];
  if (!p) return '';
  if (g.treats < 1) return 'Sem petiscos. Eles saem de missões, giros e da roleta.';
  if (p.l >= 5) return 'Nível máximo!';
  g.treats--; p.x++;
  if (p.x >= petNeed(p.l)) { p.x = 0; p.l++; return `${PETS.find((x) => x.id === id)!.n} subiu para o nível ${p.l}!`; }
  return 'Nham! Quase lá.';
}
export function buyEgg(g: Game): string {
  if (g.gems < 15) return 'Precisa de 15 gemas.';
  g.gems -= 15;
  const free = PETS.filter((p) => !g.pets[p.id]);
  if (!free.length) { g.treats += 3; return 'Você já tem todos os bichos! Ganhou 3 petiscos.'; }
  const p = free[Math.floor(Math.random() * free.length)];
  g.pets[p.id] = { l: 1, x: 0 };
  if (!g.active) g.active = p.id;
  return `Nasceu: ${p.e} ${p.n}!`;
}

// ---------- Cartas ----------
export const HOURS6 = 6 * 36e5;
export function openChest(g: Game, free: boolean): string[] | null {
  if (free) {
    if (Date.now() < g.chestT) return null;
    g.chestT = Date.now() + HOURS6;
  } else {
    if (g.gems < 8) return null;
    g.gems -= 8;
  }
  const n = free ? 2 : 3;
  return Array.from({ length: n }, () => { const c = drawCard(g); return c.e + ' ' + c.n; });
}
export const setDone = (g: Game, s: number) => CARDS.filter((c) => c.s === s).every((c) => g.cards[c.id] > 0);
export function claimSet(g: Game, s: number): string {
  if (!setDone(g, s) || g.setsClaimed.includes(s)) return '';
  g.setsClaimed.push(s); g.gems += 10; g.energy += 20;
  return `Coleção ${SETS[s]} completa! +10 gemas e +20 de energia.`;
}

// ---------- Rotina diária ----------
export function claimMission(g: Game, id: string): string {
  const d = daily(g); const m = DAILY.find((x) => x.id === id)!;
  if ((d.p[id] || 0) < m.n || d.c[id]) return '';
  d.c[id] = true; return 'Recompensa: ' + grant(g, m.r);
}
export function streakInfo(g: Game) {
  const t = dayKey(), y = dayKey(-1);
  if (g.lastClaim === t) return { idx: (g.streak - 1 + 7) % 7, claimed: true };
  return { idx: (g.lastClaim === y ? g.streak : 0) % 7, claimed: false };
}
export function claimStreak(g: Game): string {
  const s = streakInfo(g);
  if (s.claimed) return '';
  const cont = g.lastClaim === dayKey(-1);
  g.streak = (cont ? g.streak : 0) + 1; g.lastClaim = dayKey();
  return 'Dia ' + (s.idx + 1) + ': ' + grant(g, STREAK[s.idx].r);
}
export const wheelReady = (g: Game) => Date.now() >= g.wheelT;
export function spinWheel(g: Game): string {
  if (!wheelReady(g)) return '';
  g.wheelT = Date.now() + 8 * 36e5;
  const w = WHEEL[Math.floor(Math.random() * WHEEL.length)];
  return 'Roleta: ' + grant(g, w.r);
}

// Quando o jogador volta depois de um tempo, um rival tenta atacar a vila dele
export function awayEvent(g: Game): string {
  const away = Date.now() - g.last;
  g.last = Date.now();
  if (away < 20 * 60000 || g.coins < 1000) return '';
  const rival = RIVALS[Math.floor(Math.random() * RIVALS.length)];
  if (g.shield > 0) { g.shield--; return `${rival} tentou atacar sua vila enquanto você estava fora, mas um escudo protegeu tudo!`; }
  const lost = Math.min(Math.round(g.coins * 0.08), Math.round(1500 * scale(g)));
  g.coins -= lost; g.revenge = rival;
  return `${rival} atacou sua vila e levou ${fmt(lost)} moedas. Vingança liberada: seu próximo ataque contra ele rende o dobro!`;
}

// Invasão enquanto o jogador está jogando: o escudo protege; sem escudo, perde um pouco de moedas
export function liveInvasion(g: Game): string {
  if (g.coins < 1000) return '';
  const rival = RIVALS[Math.floor(Math.random() * RIVALS.length)];
  if (g.shield > 0) { g.shield--; return `${rival} invadiu sua vila, mas um escudo bloqueou! Escudos restantes: ${g.shield}.`; }
  const lost = Math.min(Math.round(g.coins * 0.06), Math.round(1200 * scale(g)));
  g.coins -= lost; g.revenge = rival;
  return `${rival} invadiu sua vila e levou ${fmt(lost)} moedas! Vingança liberada: seu próximo ataque contra ele rende o dobro.`;
}

// ---------- Torre dos Chefes (reinicia toda segunda-feira) ----------
export const BOSSES = [
  { n: 'Gosma Real', hp: 5, r: { coins: 3000, sc: true } },
  { n: 'Goblin Ladrão', hp: 8, r: { gems: 5, treats: 2 } },
  { n: 'Golem de Pedra', hp: 12, r: { coins: 12000, sc: true, chest: 1 } },
  { n: 'Serpe das Brumas', hp: 16, r: { gems: 10, frag: 2, chest: 2 } },
  { n: 'Rei Lich', hp: 20, r: { gems: 30, frag: 5, chest: 3, coins: 40000, sc: true } },
];
export const weekKey = () => dayKey(-((new Date().getDay() + 6) % 7));
export function tower(g: Game) {
  const k = weekKey();
  if (g.tower.wk !== k) g.tower = { wk: k, floor: 0, dmg: 0 };
  return g.tower;
}
export function towerHit(g: Game, n = 1): string {
  const t = tower(g);
  if (t.floor >= BOSSES.length) return '';
  t.dmg += n;
  let out = '';
  while (t.floor < BOSSES.length && t.dmg >= BOSSES[t.floor].hp) {
    const b = BOSSES[t.floor];
    t.dmg -= b.hp;
    out += ` · ${b.n} derrotado! ${grant(g, b.r)}`;
    t.floor++;
  }
  if (t.floor >= BOSSES.length) t.dmg = 0;
  return out;
}

// ---------- Conquistas ----------
const distinct = (g: Game) => Object.keys(g.cards).filter((k) => g.cards[k] > 0).length;
export const ACH: { id: string; t: string; n: number; gems: number; f: (g: Game) => number }[] = [
  { id: 's100', t: 'Gire 100 vezes', n: 100, gems: 5, f: (g) => g.spins },
  { id: 's500', t: 'Gire 500 vezes', n: 500, gems: 10, f: (g) => g.spins },
  { id: 's2000', t: 'Gire 2.000 vezes', n: 2000, gems: 25, f: (g) => g.spins },
  { id: 'a10', t: 'Ataque 10 vilas', n: 10, gems: 5, f: (g) => g.stats.attacks },
  { id: 'a50', t: 'Ataque 50 vilas', n: 50, gems: 10, f: (g) => g.stats.attacks },
  { id: 'a200', t: 'Ataque 200 vilas', n: 200, gems: 25, f: (g) => g.stats.attacks },
  { id: 'v1', t: 'Complete 1 vila', n: 1, gems: 8, f: (g) => g.lvl },
  { id: 'v3', t: 'Complete 3 vilas', n: 3, gems: 15, f: (g) => g.lvl },
  { id: 'v5', t: 'Complete 5 vilas', n: 5, gems: 30, f: (g) => g.lvl },
  { id: 'd1', t: 'Liberte 1 dragão', n: 1, gems: 10, f: (g) => g.dragons.length },
  { id: 'd3', t: 'Liberte 3 dragões', n: 3, gems: 20, f: (g) => g.dragons.length },
  { id: 'd5', t: 'Liberte todos os dragões', n: DRAGONS.length, gems: 40, f: (g) => g.dragons.length },
  { id: 'c6', t: 'Ache 6 cartas diferentes', n: 6, gems: 8, f: distinct },
  { id: 'c12', t: 'Ache todas as cartas', n: CARDS.length, gems: 20, f: distinct },
];
export function claimAch(g: Game, id: string): string {
  const a = ACH.find((x) => x.id === id);
  if (!a || g.ach.includes(id) || a.f(g) < a.n) return '';
  g.ach.push(id); g.gems += a.gems;
  return `Conquista "${a.t}": +${a.gems} gemas!`;
}
export const achReady = (g: Game) => ACH.some((a) => !g.ach.includes(a.id) && a.f(g) >= a.n);

// Presente para quem volta depois de mais de 6 horas (chamar antes de awayEvent)
export function comeback(g: Game): string {
  if (Date.now() - g.last < 6 * 36e5) return '';
  g.energy += 10;
  return 'Bem-vindo de volta! Ganhou +10 de energia.';
}

// ---------- Loja (só com gemas do jogo, sem dinheiro real) ----------
export const SHOP: { id: string; t: string; ic: string; gems: number; r: any }[] = [
  { id: 'en', t: '+15 de energia', ic: 'bolt', gems: 3, r: { energy: 15 } },
  { id: 'e50', t: '+60 de energia', ic: 'bolt', gems: 10, r: { energy: 60 } },
  { id: 'e150', t: '+180 de energia', ic: 'bolt', gems: 25, r: { energy: 180 } },
  { id: 'e300', t: '+400 de energia (pacote grande)', ic: 'bolt', gems: 50, r: { energy: 400 } },
  { id: 'sh', t: 'Escudo extra', ic: 'shield', gems: 5, r: { shield: 1 } },
  { id: 'tr', t: '5 petiscos', ic: 'e:🍖', gems: 4, r: { treats: 5 } },
  { id: 'fr', t: '3 fragmentos de ovo', ic: 'egg', gems: 12, r: { frag: 3 } },
  { id: 'ca', t: '1 carta aleatória', ic: 'e:🃏', gems: 6, r: { chest: 1 } },
  { id: 'co', t: 'Saco de moedas', ic: 'coin', gems: 10, r: { coins: 6000, sc: true } },
];
export const dealIndex = () => {
  let h = 0;
  for (const c of dayKey()) h = (h * 31 + c.charCodeAt(0)) % 997;
  return h % SHOP.length;
};
export const dealPrice = (gems: number) => Math.max(1, Math.ceil(gems * 0.6));
export function buy(g: Game, id: string, deal = false): string {
  const it = SHOP.find((x) => x.id === id);
  if (!it) return '';
  if (deal && g.dealDay === dayKey()) return 'A oferta de hoje já foi comprada.';
  const price = deal ? dealPrice(it.gems) : it.gems;
  if (g.gems < price) return 'Gemas insuficientes.';
  g.gems -= price;
  if (deal) g.dealDay = dayKey();
  return 'Comprado: ' + grant(g, it.r);
}

// ---------- Ranking contra os rivais do reino (simulado, sem servidor) ----------
const BOTS = ['Brutus', 'Lyra', 'Kael', 'Mira', 'Thorn', 'Zara', 'Orin', 'Nala', 'Drogo'];
const seeded = (s: string) => { let h = 7; for (const c of s) h = (h * 131 + c.charCodeAt(0)) % 100003; return h / 100003; };
export const score = (g: Game) =>
  g.lvl * 25 + g.b.reduce((a, b) => a + b, 0) + g.dragons.length * 40 + distinct(g) * 3 + Math.floor(g.stats.attacks / 5);
export function ranking(g: Game) {
  const wk = weekKey(), dow = (new Date().getDay() + 6) % 7;
  const bots = BOTS.map((n, i) => ({ n, s: Math.round((10 + i * 30 + seeded(n + wk) * 30) * (1 + 0.05 * dow)), me: false }));
  return [...bots, { n: 'Você', s: score(g), me: true }].sort((a, b) => b.s - a.s || (a.me ? -1 : 1));
}
export const RANK_PRIZE = [20, 10, 5];
export function claimRank(g: Game): string {
  const wk = weekKey();
  if (g.rankWk === wk) return 'O prêmio desta semana já foi pego.';
  const pos = ranking(g).findIndex((x) => x.me);
  if (pos > 2) return 'Chegue ao top 3 para ganhar o prêmio.';
  g.rankWk = wk; g.gems += RANK_PRIZE[pos];
  return `Top ${pos + 1} da semana! +${RANK_PRIZE[pos]} gemas.`;
}

// ---------- Baús com tempo, mina e expedições: sempre há algo para fazer ----------
export const BAU = [
  { n: 'Baú de Madeira', e: '📦', min: 15, cards: 2, en: 20, pet: 0, coins: 1500, gems: 0, price: 0, it: 0.2, egg: false },
  { n: 'Baú de Prata', e: '🎁', min: 60, cards: 3, en: 50, pet: 0.06, coins: 5000, gems: 1, price: 10, it: 0.5, egg: false },
  { n: 'Baú de Ouro', e: '🧰', min: 180, cards: 4, en: 110, pet: 0.18, coins: 15000, gems: 3, price: 25, it: 0.85, egg: false },
  { n: 'Baú Mágico', e: '🔮', min: 360, cards: 6, en: 220, pet: 0.4, coins: 40000, gems: 8, price: 60, it: 1.5, egg: false },
  { n: 'Baú do Dragão', e: '🐲', min: 600, cards: 8, en: 300, pet: 0.6, coins: 100000, gems: 15, price: 120, it: 2.2, egg: true },
  { n: 'Baú de Natal', e: '🎄', min: 240, cards: 6, en: 150, pet: 0.3, coins: 30000, gems: 6, price: 45, it: 1.2, egg: false },
];
const newTier = () => { const r = Math.random(); return r < 0.46 ? 0 : r < 0.76 ? 1 : r < 0.92 ? 2 : r < 0.98 ? 3 : 4; };
function bauRewards(g: Game, k: number): string[] {
  const b = BAU[k], out: string[] = [];
  for (let i = 0; i < b.cards; i++) { const c = drawCard(g); out.push(c.e + ' ' + c.n); }
  g.energy += b.en; out.push('⚡ ' + b.en + ' de energia');
  const co = Math.round(b.coins * scale(g)); g.coins += co; out.push('🪙 ' + fmt(co));
  if (b.gems) { g.gems += b.gems; out.push('💎 ' + b.gems); }
  if (b.egg) out.push('🥚 ' + giveEgg(g));
  out.push(...dropItems(g, b.it));
  { const e = 3 * (k + 1); g.ess += e; out.push('🔮 ' + e + ' de essência'); }
  if (Math.random() < b.pet) {
    const free = PETS.filter((p) => !g.pets[p.id]);
    if (free.length) { const p = free[Math.floor(Math.random() * free.length)]; g.pets[p.id] = { l: 1, x: 0 }; out.push('NOVO MASCOTE: ' + p.e + ' ' + p.n + '!'); }
    else { g.treats += 3; out.push('🍖 3 petiscos'); }
  }
  return out;
}
export function openBau(g: Game, i: number): string[] | null {
  const s = g.baus[i];
  if (!s || Date.now() < s.t) return null;
  const r = bauRewards(g, s.k);
  const k = newTier();
  g.baus[i] = { k, t: Date.now() + BAU[k].min * 6e4 };
  return r;
}
export const speedCost = (g: Game, i: number) => Math.max(1, Math.ceil((g.baus[i].t - Date.now()) / (10 * 6e4)));
export function speedBau(g: Game, i: number): string {
  const s = g.baus[i];
  if (!s || Date.now() >= s.t) return '';
  const c = speedCost(g, i);
  if (g.gems < c) return 'Precisa de ' + c + ' gemas.';
  g.gems -= c; s.t = 0; return 'Baú pronto para abrir!';
}
export function buyBau(g: Game, k: number): string[] | null {
  if (g.gems < BAU[k].price) return null;
  g.gems -= BAU[k].price; return bauRewards(g, k);
}

export function minaState(g: Game, now = Date.now()) {
  const add = Math.floor((now - g.mina.t) / MINA_MS);
  const n = Math.min(MINA_MAX, g.mina.n + Math.max(0, add));
  const next = n >= MINA_MAX ? 0 : MINA_MS - ((now - g.mina.t) % MINA_MS);
  return { n, next };
}
export function cavar(g: Game): string | null {
  const now = Date.now(), m = minaState(g, now);
  if (m.n < 1) return null;
  g.mina = { n: m.n - 1, t: m.n >= MINA_MAX ? now : g.mina.t + Math.floor((now - g.mina.t) / MINA_MS) * MINA_MS };
  const r = Math.random();
  if (r < 0.5) return 'Moedas: ' + grant(g, { coins: 700, sc: true });
  if (r < 0.7) { const e = 4 + Math.floor(Math.random() * 5); g.energy += e; return '⚡ ' + e + ' de energia'; }
  if (r < 0.8) { g.gems += 1; return '💎 1 gema!'; }
  if (r < 0.9) { const c = drawCard(g); return 'Carta: ' + c.e + ' ' + c.n; }
  if (r < 0.96) { g.treats += 1; return '🍖 1 petisco'; }
  return 'Tesouro! ' + grant(g, { coins: 5000, gems: 3, sc: true });
}

export const EXPS = [
  { n: 'Patrulha curta', e: '🧭', min: 5, r: { coins: 3000, sc: true, chest: 1, ess: 3 } },
  { n: 'Caverna profunda', e: '⛏️', min: 750, r: { coins: 12000, sc: true, energy: 40, chest: 2, ess: 10 } },
  { n: 'Ninho distante', e: '🐲', min: 120, r: { coins: 40000, sc: true, energy: 120, gems: 4, chest: 3, ess: 30 } },
];
export function startExp(g: Game, slot: number, k: number): boolean {
  const s = g.exp[slot];
  if (!s || s.k !== -1) return false;
  g.exp[slot] = { k, t: Date.now() + EXPS[k].min * 6e4 }; return true;
}
export function collectExp(g: Game, slot: number): string | null {
  const s = g.exp[slot];
  if (!s || s.k < 0 || Date.now() < s.t) return null;
  const r = grant(g, EXPS[s.k].r);
  g.exp[slot] = { k: -1, t: 0 };
  return r;
}

// ---------- Mapa do tesouro ----------
export const MAP_W = 5, MAP_H = 7, MAP_N = MAP_W * MAP_H;
const rng = (seed: number) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const MAP_NAMES = ['Floresta Esquecida', 'Deserto Rubro', 'Ilhas Flutuantes', 'Pântano Sombrio', 'Montanhas Geladas', 'Vale dos Vulcões'];
export const TERR = [['🌲', '⛰️', '🌲', '🌾', '🌳'], ['🏜️', '🌵', '⛰️', '🏜️', '🌋'], ['☁️', '🌊', '🏝️', '☁️', '🌴'], ['🌿', '🕸️', '🌲', '🌫️', '🍄'], ['❄️', '⛰️', '🌨️', '🌲', '🧊'], ['🌋', '🔥', '⛰️', '🌫️', '🪨']];
export const TILE: Record<string, { e: string; t: string }> = {
  coin: { e: '🪙', t: 'Moedas' }, rico: { e: '💰', t: 'Tesouro' }, gem: { e: '💎', t: 'Gemas' }, bau: { e: '🧰', t: 'Baú' },
  ovo: { e: '🥚', t: 'Ovo' }, energia: { e: '⚡', t: 'Energia' }, carta: { e: '🃏', t: 'Cartas' }, fonte: { e: '⛲', t: 'Fonte' },
  caverna: { e: '🕳️', t: 'Caverna' }, luta: { e: '⚔️', t: 'Combate' }, vazio: { e: '🍂', t: 'Nada' },
};
export function mapTiles(seed: number, n = 0): { t: string; terr: string }[] {
  const r = rng(seed), th = TERR[n % TERR.length];
  const W: [string, number][] = [['coin', 22], ['rico', 8], ['gem', 9], ['bau', 9], ['ovo', 6], ['energia', 10], ['carta', 9], ['fonte', 4], ['luta', 9], ['vazio', 14]];
  const tot = W.reduce((a, b) => a + b[1], 0);
  const tiles = Array.from({ length: MAP_N }, () => {
    let x = r() * tot, t = 'vazio';
    for (const [k, w] of W) { if (x < w) { t = k; break; } x -= w; }
    return { t, terr: th[Math.floor(r() * th.length)] };
  });
  tiles[Math.floor(r() * MAP_N)].t = 'caverna';
  return tiles;
}
export function stepState(g: Game, now = Date.now()) {
  const add = Math.floor((now - g.map.t) / stepMs(g));
  const n = Math.min(STEP_MAX, g.map.steps + Math.max(0, add));
  return { n, next: n >= STEP_MAX ? 0 : stepMs(g) - ((now - g.map.t) % stepMs(g)) };
}
export function buySteps(g: Game): string {
  if (g.gems < 4) return 'Precisa de 4 gemas.';
  g.gems -= 4; g.map.steps = stepState(g).n + 5; g.map.t = Date.now(); return '+5 passos!';
}
Object.assign(TILE, {
  cristal: { e: '💠', t: 'Cristal' }, pirata: { e: '🏴‍☠️', t: 'Pirata' }, canhao: { e: '💣', t: 'Tesouro do Capitão' }, reliquia: { e: '🏺', t: 'Relíquia' },
  gelo: { e: '🧊', t: 'Gelo' }, magma: { e: '🌋', t: 'Magma' }, fada: { e: '🧚', t: 'Fada' }, mochila: { e: '🎒', t: 'Mochila' },
});
type MapDef = { id: string; n: string; e: string; lvl: number; terr?: string[]; w?: [string, number][] };
export const MAPS: MapDef[] = [
  { id: 'floresta', n: 'Floresta Esquecida', e: '🌲', lvl: 0 },
  { id: 'mina', n: 'Mina de Cristais', e: '⛏️', lvl: 1, terr: ['⛰️', '🪨', '⛏️', '🕳️'], w: [['cristal', 22], ['gem', 14], ['coin', 12], ['rico', 8], ['energia', 8], ['mochila', 8], ['luta', 8], ['vazio', 10], ['bau', 6]] },
  { id: 'piratas', n: 'Ilha dos Piratas', e: '🏴‍☠️', lvl: 2, terr: ['🌴', '🌊', '🏝️', '⚓'], w: [['pirata', 18], ['rico', 14], ['bau', 14], ['coin', 16], ['canhao', 4], ['carta', 8], ['mochila', 8], ['vazio', 8], ['luta', 6]] },
  { id: 'ruinas', n: 'Ruínas Antigas', e: '🏛️', lvl: 3, terr: ['🏛️', '🗿', '🏺', '🌵'], w: [['reliquia', 20], ['ovo', 10], ['carta', 16], ['mochila', 10], ['gem', 8], ['coin', 10], ['luta', 8], ['vazio', 10], ['fonte', 4]] },
  { id: 'geleira', n: 'Geleira Eterna', e: '🧊', lvl: 4, terr: ['❄️', '🧊', '🏔️', '🌨️'], w: [['gelo', 20], ['energia', 16], ['gem', 10], ['bau', 10], ['ovo', 6], ['mochila', 8], ['luta', 8], ['coin', 12], ['vazio', 8]] },
  { id: 'vulcao', n: 'Vale dos Vulcões', e: '🌋', lvl: 5, terr: ['🌋', '🔥', '🪨', '♨️'], w: [['magma', 20], ['rico', 14], ['ovo', 8], ['bau', 12], ['gem', 10], ['luta', 12], ['mochila', 8], ['vazio', 8]] },
  { id: 'jardim', n: 'Jardim das Fadas', e: '🧚', lvl: 6, terr: ['🌸', '🍄', '🌺', '🦋'], w: [['fada', 18], ['carta', 14], ['energia', 12], ['ovo', 8], ['gem', 10], ['bau', 10], ['mochila', 10], ['coin', 10], ['vazio', 6]] },
];
const defaultSeed = (id: string) => { let h = 17; for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 99991; return h; };
export const mapSt = (g: Game, id: string) => (id === 'floresta' ? g.map : g.maps[id] ?? { seed: defaultSeed(id), open: [] as number[], n: 0 });
export function tilesFor(id: string, seed: number, n: number): { t: string; terr: string }[] {
  const def = MAPS.find((m) => m.id === id)!;
  if (!def.w) return mapTiles(seed, n);
  const r = rng(seed + n * 977);
  const tot = def.w.reduce((a, b) => a + b[1], 0);
  const tiles = Array.from({ length: MAP_N }, () => {
    let x = r() * tot, t = 'vazio';
    for (const [k, w] of def.w!) { if (x < w) { t = k; break; } x -= w; }
    return { t, terr: def.terr![Math.floor(r() * def.terr!.length)] };
  });
  tiles[Math.floor(r() * MAP_N)].t = 'caverna';
  return tiles;
}
function applyTile(g: Game, t: string): string {
  switch (t) {
    case 'cristal': { const n = 3 + Math.floor(Math.random() * 3); g.gems += n; return `Veio de cristais! +${n} gemas ` + dropItems(g, 0.4).join(', '); }
    case 'pirata': return 'Você derrotou piratas! ' + grant(g, { coins: 9000, sc: true }) + ' ' + dropItems(g, 0.3).join(', ');
    case 'canhao': return 'TESOURO DO CAPITÃO! ' + grant(g, { coins: 30000, gems: 3, sc: true }) + ', ' + bauRewards(g, 2).join(', ');
    case 'reliquia': return 'Relíquia antiga! ' + [drawCard(g), drawCard(g), drawCard(g)].map((c) => c.e + ' ' + c.n).join(', ') + ' ' + dropItems(g, 0.6).join(', ');
    case 'gelo': g.energy += 60; return 'Bloco de gelo mágico: +60 de energia e ' + grant(g, { coins: 3000, sc: true });
    case 'magma': return 'Forja de magma! ' + grant(g, { coins: 14000, gems: 1, sc: true }) + ' ' + dropItems(g, 0.3).join(', ');
    case 'fada': g.map.steps += 3; g.energy += 30; return 'Uma fada abençoou você! +3 passos, +30 de energia ' + dropItems(g, 0.4).join(', ');
    case 'mochila': return 'Mochila perdida! ' + dropItems(g, 1.2).join(', ');
    case 'coin': return 'Moedas no chão! ' + grant(g, { coins: 2500, sc: true });
    case 'rico': return 'Tesouro enterrado! ' + grant(g, { coins: 9000, gems: 1, sc: true });
    case 'gem': { const n = 2 + Math.floor(Math.random() * 3); g.gems += n; return `Achou ${n} gemas!`; }
    case 'bau': return 'Baú! ' + bauRewards(g, Math.floor(Math.random() * 3)).join(', ');
    case 'ovo': return 'Ovo de dragão! ' + giveEgg(g);
    case 'energia': { const e = 25 + Math.floor(Math.random() * 40); g.energy += e; return `Cristal de energia: +${e}`; }
    case 'carta': return 'Cartas: ' + [drawCard(g), drawCard(g)].map((c) => c.e + ' ' + c.n).join(', ');
    case 'fonte': g.map.steps += 4; return 'Fonte mágica! +4 passos.';
    case 'caverna': g.cave.torch += 3; return 'Entrada de caverna! +3 tochas. Vá até a aba Caverna.';
    case 'luta': return 'Você venceu um troll! ' + grant(g, { coins: 4000, sc: true });
    default: g.treats++; return 'Só folhas secas... achou 1 petisco.';
  }
}
export function openMapTile(g: Game, id: string, i: number, free = false): string | null {
  const idx = MAPS.findIndex((m) => m.id === id);
  if (idx < 0 || g.lvl < MAPS[idx].lvl) return null;
  const now = Date.now();
  const st = id === 'floresta' ? g.map : (g.maps[id] = g.maps[id] ?? { seed: defaultSeed(id), open: [], n: 0 });
  if (st.open.includes(i)) return null;
  if (!free) {
    const s = stepState(g, now);
    if (s.n < 1) return null;
    g.map.steps = s.n - 1;
    g.map.t = s.n >= STEP_MAX ? now : g.map.t + Math.floor((now - g.map.t) / stepMs(g)) * stepMs(g);
  }
  st.open.push(i);
  let txt = applyTile(g, tilesFor(id, st.seed, st.n)[i].t);
  if (st.open.length >= MAP_N) {
    const gm = 10 + 4 * idx, en = 60 + 40 * idx;
    g.gems += gm; g.energy += en;
    txt += ` · MAPA COMPLETO! +${gm} gemas, +${en} de energia. ` + bauRewards(g, Math.min(3, 1 + Math.floor(idx / 2))).join(', ');
    const ns = Math.floor(Math.random() * 1e6);
    if (id === 'floresta') g.map = { ...g.map, seed: ns, open: [], n: g.map.n + 1 };
    else g.maps[id] = { seed: ns, open: [], n: st.n + 1 };
  }
  return txt;
}
export function useBussola(g: Game, id: string): string | null {
  if (!(g.items.bussola > 0)) return null;
  const st = mapSt(g, id);
  const closed = Array.from({ length: MAP_N }, (_, i) => i).filter((i) => !st.open.includes(i));
  if (!closed.length) return null;
  const r = openMapTile(g, id, closed[Math.floor(Math.random() * closed.length)], true);
  if (r) g.items.bussola--;
  return r;
}
export function openTile(g: Game, i: number): string | null {
  const now = Date.now(), s = stepState(g, now);
  if (s.n < 1 || g.map.open.includes(i)) return null;
  g.map.steps = s.n - 1;
  g.map.t = s.n >= STEP_MAX ? now : g.map.t + Math.floor((now - g.map.t) / stepMs(g)) * stepMs(g);
  g.map.open.push(i);
  const t = mapTiles(g.map.seed, g.map.n)[i].t;
  let txt = '';
  switch (t) {
    case 'coin': txt = 'Moedas no chão! ' + grant(g, { coins: 2500, sc: true }); break;
    case 'rico': txt = 'Tesouro enterrado! ' + grant(g, { coins: 9000, gems: 1, sc: true }); break;
    case 'gem': { const n = 2 + Math.floor(Math.random() * 3); g.gems += n; txt = `Achou ${n} gemas!`; break; }
    case 'bau': txt = 'Baú! ' + bauRewards(g, Math.floor(Math.random() * 3)).join(', '); break;
    case 'ovo': txt = 'Ovo de dragão! ' + giveEgg(g); break;
    case 'energia': { const e = 25 + Math.floor(Math.random() * 40); g.energy += e; txt = `Cristal de energia: +${e}`; break; }
    case 'carta': txt = 'Cartas: ' + [drawCard(g), drawCard(g)].map((c) => c.e + ' ' + c.n).join(', '); break;
    case 'fonte': g.map.steps += 4; txt = 'Fonte mágica! +4 passos.'; break;
    case 'caverna': g.cave.torch += 3; txt = 'Entrada da caverna! +3 tochas. Vá até a aba Caverna.'; break;
    case 'luta': txt = 'Você venceu um troll! ' + grant(g, { coins: 4000, sc: true }); break;
    default: g.treats++; txt = 'Só folhas secas... achou 1 petisco.';
  }
  if (g.map.open.length >= MAP_N) {
    g.gems += 10; g.energy += 60;
    g.map = { seed: Math.floor(Math.random() * 1e6), open: [], steps: Math.max(g.map.steps, 8), t: now, n: g.map.n + 1 };
    txt += ' MAPA COMPLETO! +10 gemas, +60 de energia. Novo mapa liberado!';
  }
  return txt;
}

// ---------- Caverna dos ovos ----------
export const CAVE_DRAGONS = [
  { id: 'cristal', n: 'Cristalina', col: '#7fe6dc', w: 30, min: 20, ra: 'Comum' },
  { id: 'magma', n: 'Magmar', col: '#ff3b1a', w: 25, min: 20, ra: 'Comum' },
  { id: 'rosa', n: 'Pétala', col: '#ff8ac0', w: 18, min: 45, ra: 'Raro' },
  { id: 'obsidiana', n: 'Obsidiana', col: '#6a6a8a', w: 12, min: 45, ra: 'Raro' },
  { id: 'abissal', n: 'Abissal', col: '#2a5aff', w: 8, min: 90, ra: 'Épico' },
  { id: 'ouroantigo', n: 'Ouro Antigo', col: '#e0b040', w: 4, min: 90, ra: 'Épico' },
  { id: 'espectro', n: 'Espectro', col: '#b9ffd0', w: 2, min: 180, ra: 'Lendário' },
  { id: 'primordial', n: 'Primordial', col: '#f4f4ff', w: 1, min: 180, ra: 'Lendário' },
  { id: 'jade', n: 'Jade', col: '#2ad08a', w: 26, min: 20, ra: 'Comum' },
  { id: 'ambar', n: 'Âmbar', col: '#ffa31a', w: 22, min: 20, ra: 'Comum' },
  { id: 'safira', n: 'Safira', col: '#2a6aff', w: 12, min: 45, ra: 'Raro' },
  { id: 'ametista', n: 'Ametista', col: '#a04aff', w: 10, min: 45, ra: 'Raro' },
  { id: 'vulcano', n: 'Vulcano', col: '#ff6a00', w: 9, min: 45, ra: 'Raro' },
  { id: 'tempestade', n: 'Tempestade', col: '#7a8aff', w: 5, min: 90, ra: 'Épico' },
  { id: 'sombra', n: 'Sombra Eterna', col: '#2a2a3a', w: 4, min: 90, ra: 'Épico' },
  { id: 'celestial', n: 'Celestial', col: '#ffe9a0', w: 1.5, min: 180, ra: 'Lendário' },
];
// Cavernas diferentes: cada uma tem seus próprios dragões e um tipo de achado extra
export const CAVES = [
  { id: 'cristal', n: 'Caverna de Cristal', e: '💎', lvl: 0, pool: ['cristal', 'rosa', 'jade', 'safira', 'ametista', 'celestial'], extra: 'gemas' },
  { id: 'magma', n: 'Caverna de Magma', e: '🌋', lvl: 2, pool: ['magma', 'ambar', 'ouroantigo', 'obsidiana', 'vulcano'], extra: 'moedas' },
  { id: 'gelo', n: 'Gruta Congelada', e: '🧊', lvl: 4, pool: ['abissal', 'espectro', 'safira', 'tempestade', 'cristal'], extra: 'energia' },
  { id: 'abismo', n: 'Abismo Sombrio', e: '🌑', lvl: 6, pool: ['obsidiana', 'sombra', 'espectro', 'primordial', 'tempestade'], extra: 'itens' },
];
export function giveEgg(g: Game): string {
  const cv = CAVES.find((c) => c.id === g.cav) ?? CAVES[0];
  const pool = CAVE_DRAGONS.filter((d) => cv.pool.includes(d.id));
  const tot = pool.reduce((a, d) => a + d.w, 0);
  let x = Math.random() * tot, d = pool[0];
  for (const c of pool) { if (x < c.w) { d = c; break; } x -= c.w; }
  g.cave.bag.push(d.id);
  return 'Ovo ' + d.ra.toLowerCase() + ' na sua bolsa. Leve à incubadora na Caverna.';
}
export function torchState(g: Game, now = Date.now()) {
  const add = Math.floor((now - g.cave.t) / TORCH_MS);
  const n = g.cave.torch >= TORCH_MAX ? g.cave.torch : Math.min(TORCH_MAX, g.cave.torch + Math.max(0, add));
  return { n, next: n >= TORCH_MAX ? 0 : TORCH_MS - ((now - g.cave.t) % TORCH_MS) };
}
export function selectCave(g: Game, id: string): boolean {
  const c = CAVES.find((x) => x.id === id);
  if (!c || g.lvl < c.lvl) return false;
  g.cav = id; return true;
}
export function exploreCave(g: Game): string | null {
  const r = exploreCave0(g);
  if (!r) return r;
  const c = CAVES.find((x) => x.id === g.cav) ?? CAVES[0];
  let ex = '';
  if (c.extra === 'gemas') { g.gems += 1; ex = ' · 💎 +1'; }
  else if (c.extra === 'moedas') { ex = ' · 🪙 ' + grant(g, { coins: 2500, sc: true }); }
  else if (c.extra === 'energia') { g.energy += 15; ex = ' · ⚡ +15'; }
  else ex = dropItems(g, 0.4).map((t) => ' · ' + t).join('');
  return r + ex;
}
function exploreCave0(g: Game): string | null {
  const now = Date.now(), s = torchState(g, now);
  if (s.n < 1) return null;
  g.cave.torch = s.n - 1;
  g.cave.t = s.n >= TORCH_MAX ? now : g.cave.t + Math.floor((now - g.cave.t) / TORCH_MS) * TORCH_MS;
  g.cave.depth++;
  const r = Math.random(), egg = 0.18 + Math.min(0.14, g.cave.depth * 0.003);
  if (r < egg) return '🥚 Você achou um ovo! ' + giveEgg(g);
  if (r < egg + 0.2) return '💎 Cristais brilhantes: ' + grant(g, { gems: 2 });
  if (r < egg + 0.4) return '🪙 Veio de ouro: ' + grant(g, { coins: 6000, sc: true });
  if (r < egg + 0.55) return '🃏 Mural antigo: ' + grant(g, { chest: 2 });
  if (r < egg + 0.7) return '⚡ Cogumelos de energia: ' + grant(g, { energy: 40 });
  if (r < egg + 0.8) return '🔥 Tocha eterna: +1 tocha. ' + (g.cave.torch++, '');
  return '🦇 Só morcegos... achou 2 petiscos.' + (g.treats += 2, '');
}
export function incubate(g: Game, slot: number, bagIdx: number): boolean {
  const s = g.cave.inc[slot], id = g.cave.bag[bagIdx];
  if (!s || s.d || !id) return false;
  const d = CAVE_DRAGONS.find((x) => x.id === id)!;
  g.cave.bag.splice(bagIdx, 1);
  g.cave.inc[slot] = { d: id, t: Date.now() + d.min * 6e4 * (1 - 0.1 * pb(g, 'fenix')) }; return true;
}
export const incCost = (g: Game, slot: number) => Math.max(1, Math.ceil((g.cave.inc[slot].t - Date.now()) / (15 * 6e4)));
export function speedEgg(g: Game, slot: number): string {
  const s = g.cave.inc[slot];
  if (!s.d || Date.now() >= s.t) return '';
  const c = incCost(g, slot);
  if (g.gems < c) return 'Precisa de ' + c + ' gemas.';
  g.gems -= c; s.t = 0; return 'O ovo vai chocar!';
}
export function hatch(g: Game, slot: number): string | null {
  const s = g.cave.inc[slot];
  if (!s.d || Date.now() < s.t) return null;
  const d = CAVE_DRAGONS.find((x) => x.id === s.d)!;
  g.cave.inc[slot] = { d: '', t: 0 };
  if (g.cave.dr.includes(d.id)) { g.gems += 6; return `${d.n} já estava com você! Ganhou 6 gemas no lugar.`; }
  g.cave.dr.push(d.id);
  return `Nasceu ${d.n} (${d.ra})! Ela rende moedas enquanto você está fora.`;
}
export const caveIncome = (g: Game, now = Date.now()) =>
  Math.round(g.cave.dr.length * 1800 * scale(g) * Math.min(8, (now - g.cave.pt) / 36e5));
export function collectCave(g: Game): number {
  const n = caveIncome(g); if (n < 1) return 0;
  g.coins += n; g.cave.pt = Date.now(); return n;
}

// ---------- Natal: chefe Papai Noel e mapa de super bônus ----------
export const noelHp = (lvl: number) => Math.round(3000 * (1 + 0.3 * lvl));
export function attackNoel(g: Game, spend: number): { dmg: number; crit: boolean; won: string[] } | null {
  tick(g);
  if (g.energy < spend) return null;
  g.energy -= spend;
  const crit = Math.random() < 0.18;
  const dmg = Math.round(spend * 10 * (1 + 0.1 * pb(g, 'pinguim')) * (1 + 0.08 * g.dragons.length + 0.1 * pb(g, 'lobo') + 0.1 * pb(g, 'tigre') + 0.05 * g.cave.dr.length) * (0.9 + Math.random() * 0.25) * (crit ? 2 : 1));
  g.noel.dmg += dmg;
  const won: string[] = [];
  const hp = noelHp(g.noel.lvl);
  if (g.noel.dmg >= hp) {
    const L = g.noel.lvl;
    g.noel = { lvl: L + 1, dmg: 0 };
    g.gems += 15 + 2 * L; won.push('💎 ' + (15 + 2 * L) + ' gemas');
    g.energy += 150; won.push('⚡ 150 de energia');
    const co = Math.round(50000 * scale(g)); g.coins += co; won.push('🪙 ' + fmt(co));
    won.push(...bauRewards(g, 3));
  }
  return { dmg, crit, won };
}
export const XTILE: Record<string, { e: string; t: string }> = {
  presente: { e: '🎁', t: 'Presente' }, estrela: { e: '⭐', t: 'Estrela' }, rena: { e: '🦌', t: 'Rena' }, duende: { e: '🧝', t: 'Duende' },
  treno: { e: '🛷', t: 'Trenó' }, noel: { e: '🎅', t: 'Baú do Noel' }, biscoito: { e: '🍪', t: 'Biscoitos' }, carvao: { e: '⚫', t: 'Carvão' },
  boneco: { e: '⛄', t: 'Boneco de neve' }, super: { e: '🎄', t: 'SUPER BÔNUS' },
};
export function xTiles(seed: number): { t: string; terr: string }[] {
  const r = rng(seed);
  const W: [string, number][] = [['presente', 20], ['estrela', 8], ['rena', 10], ['duende', 10], ['treno', 8], ['biscoito', 12], ['carvao', 8], ['boneco', 8]];
  const tot = W.reduce((a, b) => a + b[1], 0);
  const ter = ['❄️', '🌲', '🎄', '⛄', '🧊'];
  const tiles = Array.from({ length: MAP_N }, () => {
    let x = r() * tot, t = 'carvao';
    for (const [k, w] of W) { if (x < w) { t = k; break; } x -= w; }
    return { t, terr: ter[Math.floor(r() * ter.length)] };
  });
  const idx = Array.from({ length: MAP_N }, (_, i) => i).sort(() => r() - 0.5);
  tiles[idx[0]].t = 'super'; tiles[idx[1]].t = 'noel'; tiles[idx[2]].t = 'noel';
  return tiles;
}
export function openXTile(g: Game, i: number): string | null {
  const now = Date.now(), s = stepState(g, now);
  if (s.n < 1 || g.xmap.open.includes(i)) return null;
  g.map.steps = s.n - 1;
  g.map.t = s.n >= STEP_MAX ? now : g.map.t + Math.floor((now - g.map.t) / stepMs(g)) * stepMs(g);
  g.xmap.open.push(i);
  const t = xTiles(g.xmap.seed)[i].t;
  let txt = '';
  switch (t) {
    case 'presente': txt = 'Presente embrulhado! ' + grant(g, { coins: 20000, gems: 2, sc: true }); break;
    case 'estrela': g.gems += 6; txt = 'Estrela de Natal: 💎 6 gemas!'; break;
    case 'rena': g.energy += 120; g.map.steps += 2; txt = 'A rena te deu uma carona! +120 de energia e +2 passos.'; break;
    case 'duende': txt = 'O duende deu cartas: ' + [1, 2, 3, 4].map(() => { const c = drawCard(g); return c.e + ' ' + c.n; }).join(', '); break;
    case 'treno': txt = 'Trenó cheio! ' + bauRewards(g, 2).join(', '); break;
    case 'noel': txt = 'BAÚ DO PAPAI NOEL! ' + bauRewards(g, 3).join(', '); break;
    case 'biscoito': g.energy += 40; txt = 'Biscoitos quentinhos: ' + grant(g, { coins: 5000, sc: true }) + ' e 40 de energia'; break;
    case 'boneco': txt = 'O boneco de neve escondia um ovo! ' + giveEgg(g); break;
    case 'super': txt = 'SUPER BÔNUS DE NATAL! ' + grant(g, { gems: 20, energy: 250, coins: 80000, sc: true }) + ', ' + bauRewards(g, 3).join(', '); break;
    default: txt = 'Só carvão... ' + grant(g, { coins: 1000, sc: true });
  }
  if (g.xmap.open.length >= MAP_N) {
    g.gems += 30; g.energy += 400; txt += ' · MAPA DO NOEL COMPLETO! +30 gemas, +400 de energia e 2 baús mágicos. ' + [...bauRewards(g, 3), ...bauRewards(g, 3)].join(', ');
    g.xmap = { seed: Math.floor(Math.random() * 1e6), open: [], n: g.xmap.n + 1 };
  }
  return txt;
}

// ---------- Marcos de giros: prêmios por jogar bastante ----------
export const MARCOS: { n: number; t: string; r: any }[] = [
  { n: 50, t: '50 giros', r: { energy: 40, treats: 2 } },
  { n: 150, t: '150 giros', r: { gems: 5, shield: 1 } },
  { n: 400, t: '400 giros', r: { coins: 30000, sc: true, chest: 2 } },
  { n: 800, t: '800 giros', r: { gems: 12, energy: 100 } },
  { n: 1500, t: '1.500 giros', r: { gems: 20, shield: 2, chest: 3 } },
  { n: 3000, t: '3.000 giros', r: { gems: 40, energy: 300, coins: 150000, sc: true } },
  { n: 6000, t: '6.000 giros', r: { gems: 80, shield: 3, chest: 5 } },
];
export function claimMarco(g: Game, i: number): string {
  const m = MARCOS[i];
  if (!m || g.spins < m.n || g.mile.includes(i)) return '';
  g.mile.push(i); return 'Marco ' + m.t + ': ' + grant(g, m.r);
}

// ---------- Mochila: itens que ajudam em tudo ----------
export const ITEMS: Record<string, { n: string; e: string; d: string; w: number }> = {
  pocao: { n: 'Poção de Energia', e: '🧪', d: 'Dá +80 de energia', w: 26 },
  ampulheta: { n: 'Ampulheta', e: '⏳', d: 'Adianta 1 hora de baús, ovos e expedições', w: 20 },
  bussola: { n: 'Bússola', e: '🧭', d: 'Abre 1 quadrado do mapa sem gastar passo', w: 20 },
  trevo: { n: 'Trevo da Sorte', e: '🍀', d: 'Os próximos 10 giros valem o dobro', w: 12 },
  chave: { n: 'Chave Dourada', e: '🗝️', d: 'Abre na hora um Baú de Ouro', w: 10 },
  tocha: { n: 'Tocha Eterna', e: '🔥', d: 'Dá +3 tochas para a caverna', w: 14 },
  pa: { n: 'Pá de Ouro', e: '⛏️', d: 'Enche 8 pás da mina', w: 14 },
  estrela: { n: 'Estrela Cadente', e: '🌠', d: 'Dá 3 gemas', w: 6 },
};
export function giveItem(g: Game, id: string, n = 1) { g.items[id] = (g.items[id] || 0) + n; }
export function dropItems(g: Game, chance: number): string[] {
  const out: string[] = [];
  let left = chance;
  while (left > 0) {
    if (Math.random() < Math.min(1, left)) {
      const tot = Object.values(ITEMS).reduce((a, b) => a + b.w, 0);
      let x = Math.random() * tot, pick = 'pocao';
      for (const [k, v] of Object.entries(ITEMS)) { if (x < v.w) { pick = k; break; } x -= v.w; }
      giveItem(g, pick); out.push('🎒 ' + ITEMS[pick].e + ' ' + ITEMS[pick].n);
    }
    left -= 1;
  }
  return out;
}
// Usa um item. Devolve linhas de resultado (ou null se não tiver / não puder).
export function useItem(g: Game, id: string): string[] | null {
  if (!(g.items[id] > 0)) return null;
  const take = () => { g.items[id]--; };
  switch (id) {
    case 'pocao': take(); g.energy += 80; return ['⚡ +80 de energia'];
    case 'ampulheta': {
      take(); const h = 36e5;
      g.baus.forEach((b) => { b.t -= h; }); g.exp.forEach((e) => { if (e.k >= 0) e.t -= h; }); g.cave.inc.forEach((e) => { if (e.d) e.t -= h; });
      return ['⏳ 1 hora adiantada em tudo!'];
    }
    case 'trevo': take(); g.luck = 10; return ['🍀 Os próximos 10 giros valem o dobro!'];
    case 'chave': take(); return ['🗝️ A chave abriu um Baú de Ouro!', ...bauRewards(g, 2)];
    case 'tocha': take(); g.cave.torch += 3; return ['🔥 +3 tochas'];
    case 'pa': take(); g.mina = { n: MINA_MAX, t: Date.now() }; return ['⛏️ Mina cheia de pás!'];
    case 'estrela': take(); g.gems += 3; return ['🌠 +3 gemas'];
    default: return null; // a bússola é usada dentro do mapa
  }
}

// ---------- Arena de Dragões: batalhas com elementos, sem gastar energia ----------
export const ARENA_MAX = 5, ARENA_MS = 25 * 6e4;
export const ELS: Record<string, { n: string; e: string; col: string; beats: string[] }> = {
  fogo: { n: 'Fogo', e: '🔥', col: '#ff6a2a', beats: ['gelo'] },
  gelo: { n: 'Gelo', e: '❄️', col: '#5cc8ff', beats: ['terra'] },
  terra: { n: 'Terra', e: '🌿', col: '#6fd36a', beats: ['raio'] },
  raio: { n: 'Raio', e: '⚡', col: '#ffd23a', beats: ['fogo'] },
  sombra: { n: 'Sombra', e: '🌑', col: '#a06bd1', beats: ['luz'] },
  luz: { n: 'Luz', e: '✨', col: '#fff0a0', beats: ['sombra'] },
};
const EL_OF: Record<string, string> = {
  ember: 'fogo', glacius: 'gelo', verdia: 'terra', tempestra: 'raio', nyx: 'sombra', solara: 'luz', mares: 'gelo', cinza: 'sombra', rubi: 'fogo', eclipse: 'sombra',
  cristal: 'gelo', magma: 'fogo', rosa: 'luz', obsidiana: 'sombra', abissal: 'gelo', ouroantigo: 'terra', espectro: 'sombra', primordial: 'luz',
  aurora: 'gelo', magmor: 'fogo', lunaris: 'sombra', celeste: 'luz',
  jade: 'terra', ambar: 'fogo', safira: 'raio', ametista: 'sombra', vulcano: 'fogo', tempestade: 'raio', sombra: 'sombra', celestial: 'luz',
};
export const LEAGUES = [{ n: 'Bronze', e: '🥉', min: 0 }, { n: 'Prata', e: '🥈', min: 200 }, { n: 'Ouro', e: '🥇', min: 500 }, { n: 'Diamante', e: '💎', min: 1000 }, { n: 'Dragão Lendário', e: '🐲', min: 2000 }];
export const leagueOf = (cup: number) => [...LEAGUES].reverse().find((l) => cup >= l.min)!;
export type Fighter = { id: string; n: string; col: string; el: string; pow: number; lv: number; stage: number };
export const STAGES = ['Filhote', 'Jovem', 'Adulto', 'Ancião'];
export const stageOf = (l: number) => (l < 5 ? 0 : l < 10 ? 1 : l < 15 ? 2 : 3);
export const EVO_MAX = 20;
export const evoCost = (l: number) => 10 + l * 8;
export function fighters(g: Game): Fighter[] {
  const out: Fighter[] = [];
  g.dragons.forEach((id) => { const d = DRAGONS.find((x) => x.id === id); if (d) out.push({ id, n: d.n, col: d.col, el: EL_OF[id] ?? 'fogo', pow: 100 + DRAGONS.indexOf(d) * 45 }); });
  const rp: Record<string, number> = { Comum: 80, Raro: 130, Épico: 200, Lendário: 320 };
  g.cave.dr.forEach((id) => { const d = CAVE_DRAGONS.find((x) => x.id === id); if (d) out.push({ id, n: d.n, col: d.col, el: EL_OF[id] ?? 'terra', pow: rp[d.ra] ?? 80 }); });
  g.hy.forEach((h) => out.push({ id: h.id, n: h.n, col: h.col, el: h.el, pow: h.pow, lv: 0, stage: 0 }));
  return out.map((f) => { const sk = SKINS.find((k) => k.id === g.skinOf[f.id]); if (sk) f.col = sk.col; const lv = g.dev[f.id] || 0; return { ...f, lv, stage: stageOf(lv), pow: Math.round(f.pow * (1 + 0.1 * g.lvl) * (1 + 0.12 * lv) * gearBonus(g) * (1 + 0.05 * (g.tal?.fogo || 0)) * (1 + 0.02 * nestLvl(g, f.id)) * (1 + 0.04 * (g.city?.forja || 0))) }; });
}
export function arenaState(g: Game, now = Date.now()) {
  const add = Math.floor((now - g.arena.t) / ARENA_MS);
  const n = g.arena.tix >= ARENA_MAX ? g.arena.tix : Math.min(ARENA_MAX, g.arena.tix + Math.max(0, add));
  return { n, next: n >= ARENA_MAX ? 0 : ARENA_MS - ((now - g.arena.t) % ARENA_MS) };
}
export type Round = { w: 'me' | 'foe'; d: number; crit: boolean; hm: number; hf: number; adv: number };
const mult = (a: string, b: string) => (ELS[a].beats.includes(b) ? 1.5 : ELS[b].beats.includes(a) ? 0.7 : 1);
const FOES: Record<string, string[]> = { fogo: ['Cinderax', 'Brasador'], gelo: ['Frostil', 'Glaciar'], terra: ['Rochedo', 'Musgoso'], raio: ['Voltrix', 'Trovão'], sombra: ['Umbra', 'Noturno'], luz: ['Lúmen', 'Aurora'] };
export function arenaBattle(g: Game, fid: string, tac: 'atk' | 'def' | 'fury') {
  const f = fighters(g).find((x) => x.id === fid);
  const now = Date.now(), s = arenaState(g, now);
  const free = flashNow()?.id === 'arena';
  if (!f || (s.n < 1 && !free)) return null;
  if (!free) g.arena.tix = s.n - 1; else g.arena.tix = s.n;
  if (!free) g.arena.t = s.n >= ARENA_MAX ? now : g.arena.t + Math.floor((now - g.arena.t) / ARENA_MS) * ARENA_MS;
  const els = Object.keys(ELS), fel = els[Math.floor(Math.random() * els.length)];
  const fpow = Math.round((85 + g.arena.cup * 0.1) * (1 + 0.1 * g.lvl) * (0.8 + Math.random() * 0.45));
  const foe = { n: FOES[fel][Math.floor(Math.random() * 2)], el: fel, col: ELS[fel].col, pow: fpow };
  let hm = f.pow * 6 * (tac === 'atk' ? 0.9 : tac === 'def' ? 1.3 : 1), hf = fpow * 6;
  const hm0 = hm, hf0 = hf, log: Round[] = [];
  const critP = tac === 'fury' ? 0.35 : 0.12;
  for (let i = 0; i < 16 && hm > 0 && hf > 0; i++) {
    const me = i % 2 === 0, atk = me ? f : foe, dfn = me ? foe : f;
    const adv = mult(atk.el, dfn.el), crit = Math.random() < (me ? critP : 0.12);
    const d = Math.round(atk.pow * (0.55 + Math.random() * 0.4) * adv * (me ? (tac === 'atk' ? 1.2 : tac === 'def' ? 0.95 : 1) : 1) * (crit ? 1.8 : 1));
    if (me) hf -= d; else hm -= d;
    log.push({ w: me ? 'me' : 'foe', d, crit, hm: Math.max(0, hm / hm0), hf: Math.max(0, hf / hf0), adv });
  }
  const win = hm / hm0 >= hf / hf0 || hf <= 0;
  const rew: string[] = [];
  if (win) {
    g.arena.cup += 25; g.arena.streak++; g.arena.wins++; g.ess += 4; rew.push('🔮 4 de essência');
    passXp(g, 8); dmProg(g, 'arena'); seaTok(g, 3);
    { const p = 10 + Math.min(g.arena.streak, 5); tourRoll(g); g.tour.pts += p; rew.push('🏅 +' + p + ' pontos no torneio'); }
    const co = Math.round(6000 * scale(g) * (1 + 0.15 * Math.min(g.arena.streak, 10))); g.coins += co; rew.push('🪙 ' + fmt(co));
    if (Math.random() < 0.25) { g.gems += 2; rew.push('💎 2'); }
    if (Math.random() < 0.5) { const c = drawCard(g); rew.push(c.e + ' ' + c.n); }
    if (g.arena.streak % 5 === 0) { rew.push('🔥 SEQUÊNCIA de ' + g.arena.streak + '!', ...bauRewards(g, 1)); }
    else rew.push(...dropItems(g, 0.25));
  } else {
    g.arena.cup = Math.max(0, g.arena.cup - 12); g.arena.streak = 0;
    const co = Math.round(800 * scale(g)); g.coins += co; rew.push('🪙 ' + fmt(co) + ' (consolo)');
  }
  return { log, win, foe, me: f, rew, cup: g.arena.cup };
}

// ---------- Raspadinha mágica ----------
export const SCR = [
  { s: '🪙', n: 'Moedas' }, { s: '💎', n: 'Gemas' }, { s: '⚡', n: 'Energia' }, { s: '🃏', n: 'Cartas' }, { s: '🐲', n: 'Ovo' }, { s: '🎁', n: 'Baú' },
];
export const SCRATCH_MS = 4 * 36e5;
export const scratchReady = (g: Game, now = Date.now()) => now >= g.scratchT;
export function scratch(g: Game, paid: boolean): { cells: string[]; win: string | null; text: string } | null {
  const now = Date.now();
  if (paid) { if (g.gems < 3) return null; g.gems -= 3; }
  else { if (now < g.scratchT) return null; g.scratchT = now + SCRATCH_MS; }
  const win = Math.random() < 0.4 ? SCR[Math.floor(Math.random() * SCR.length)].s : null;
  const cells: string[] = [];
  const cnt: Record<string, number> = {};
  const put = (sym: string) => { cells.push(sym); cnt[sym] = (cnt[sym] || 0) + 1; };
  if (win) for (let i = 0; i < 3; i++) put(win);
  while (cells.length < 9) {
    const c = SCR[Math.floor(Math.random() * SCR.length)].s;
    if ((cnt[c] || 0) >= 2 || c === win) continue;
    put(c);
  }
  cells.sort(() => Math.random() - 0.5);
  let text = 'Não foi dessa vez... mas ganhou 1 petisco.';
  if (!win) g.treats++;
  else if (win === '🪙') text = 'Moedas! ' + grant(g, { coins: 15000, sc: true });
  else if (win === '💎') { g.gems += 5; text = 'Gemas! +5'; }
  else if (win === '⚡') { g.energy += 100; text = 'Energia! +100'; }
  else if (win === '🃏') text = 'Cartas! ' + grant(g, { chest: 3 });
  else if (win === '🐲') text = 'Ovo de dragão! ' + giveEgg(g);
  else text = 'Baú! ' + bauRewards(g, 2).join(', ');
  return { cells, win, text };
}

// ---------- Evolução dos dragões (usa essência) ----------
export function evolve(g: Game, id: string): string {
  if (!fighters(g).some((f) => f.id === id)) return '';
  const l = g.dev[id] || 0;
  if (l >= EVO_MAX) return 'Esse dragão já está no nível máximo!';
  const c = evoCost(l);
  if (g.ess < c) return 'Precisa de ' + c + ' de essência.';
  g.ess -= c; g.dev[id] = l + 1;
  const st = stageOf(l + 1);
  return stageOf(l) !== st ? `EVOLUÇÃO! Agora é um dragão ${STAGES[st]}!` : `Nível ${l + 1}! Mais forte nas batalhas.`;
}

// ---------- Jardim dos Dragões: plante e colha enquanto está fora ----------
export const PLANTS = [
  { n: 'Flor de Brasa', e: '🌺', min: 250, cost: 1500, r: { coins: 6000, sc: true } },
  { n: 'Cogumelo de Energia', e: '🍄', min: 750, cost: 4000, r: { energy: 50, ess: 3 } },
  { n: 'Árvore de Gemas', e: '🌳', min: 120, cost: 10000, r: { gems: 3, ess: 8 } },
  { n: 'Rosa Dracônica', e: '🥀', min: 360, cost: 25000, r: { gems: 5, ess: 20, chest: 3 } },
];
export const plantCost = (g: Game, k: number) => Math.round(PLANTS[k].cost * scale(g));
export function plant(g: Game, slot: number, k: number): string {
  const s = g.garden[slot];
  if (!s || s.k !== -1) return '';
  const c = plantCost(g, k);
  if (g.coins < c) return 'Moedas insuficientes.';
  g.coins -= c; g.garden[slot] = { k, t: Date.now() + PLANTS[k].min * 6e4 };
  return 'Plantado!';
}
export function harvest(g: Game, slot: number): string | null {
  const s = g.garden[slot];
  if (!s || s.k < 0 || Date.now() < s.t) return null;
  const r = grant(g, PLANTS[s.k].r) + dropItems(g, s.k >= 2 ? 0.5 : 0).map((x) => ', ' + x).join('');
  g.garden[slot] = { k: -1, t: 0 };
  return r;
}

// ---------- História do Reino ----------
export const STORY = [
  { t: 'O Ovo Misterioso', x: 'Numa noite de lua vermelha, um ovo brilhante apareceu na porta da sua vila. Os anciões dizem que os dragões do reino foram aprisionados pelo Rei Lich. Só um herói de coragem pode libertá-los.' },
  { t: 'A Vila de Natal', x: 'Você chega a uma vila coberta de neve. Lá, um velho de barba branca guarda presentes... e um segredo: nem todo Papai Noel é bonzinho. Cuidado com o chefe de Natal!' },
  { t: 'O Deserto de Ouro', x: 'Sob o sol, as areias escondem ruínas e ovos antigos. Um mercador sussurra: "Quem junta fragmentos suficientes forja a chave das masmorras."' },
  { t: 'Picos Gelados', x: 'Nos picos, o vento canta o nome de Glacius. O dragão de gelo está preso, e seu rugido faz as montanhas tremerem a cada noite.' },
  { t: 'O Pântano que Observa', x: 'Olhos brilham entre as folhas. As criaturas do pântano guardam cartas raras, mas só entregam a quem as vence em batalha de verdade.' },
  { t: 'Fogo no Vulcão', x: 'O vulcão ruge. Ember, o primeiro dragão, nasceu aqui. Dizem que quem o salvar ganha para sempre o respeito do fogo.' },
  { t: 'Cidades sob as Ondas', x: 'No fundo do mar, torres de coral guardam o dragão Marés. Os tritões pedem em troca: pérolas, moedas e muita paciência.' },
  { t: 'Reino das Nuvens', x: 'Acima da tempestade, Tempestra dança entre os raios. Os ventos contam que a chave final está mais perto do que você pensa.' },
  { t: 'A Cidade que Voa', x: 'Engrenagens e velas erguem uma cidade inteira no céu. Seus engenheiros constroem armaduras para dragões, mas cobram caro.' },
  { t: 'A Cripta Sombria', x: 'Nyx vive onde a luz não chega. O Rei Lich sussurra do fundo da cripta: "Nenhum herói chega tão longe." Prove que ele está errado.' },
  { t: 'Bosque Encantado', x: 'Fadas e unicórnios guardam a última pista sobre o ninho original dos dragões. Siga os vaga-lumes.' },
  { t: 'O Ninho Original', x: 'No topo do mundo, Solara espera. Quando você chega, todos os dragões que salvou sobrevoam o céu em sua homenagem. O reino é seu, herói. Mas novas aventuras já chamam...' },
];
export function claimStory(g: Game): { t: string; x: string; r: string } | null {
  const i = g.story;
  if (i >= STORY.length || g.lvl < i) return null;
  g.story = i + 1;
  return { ...STORY[i], r: grant(g, { gems: 3 + i, ess: 5 + i * 2, coins: 5000 * (i + 1), sc: true }) };
}

// ---------- Equipamentos dos dragões ----------
export const GEAR = [
  { id: 'presa', n: 'Presa Ígnea', e: '🦷' }, { id: 'escama', n: 'Escama Real', e: '🛡️' },
  { id: 'coroa', n: 'Coroa de Chifres', e: '👑' }, { id: 'amuleto', n: 'Amuleto Arcano', e: '🧿' },
  { id: 'armadura', n: 'Armadura de Escamas', e: '🥋' }, { id: 'elmo', n: 'Elmo de Batalha', e: '⛑️' }, { id: 'asas', n: 'Asas Blindadas', e: '🪽' },
];
export const GEAR_MAX = 10;
export const gearBonus = (g: { gear: Record<string, number> }) => 1 + 0.03 * Object.values(g.gear).reduce((a, b) => a + b, 0);
export const gearCost = (g: Game, l: number) => ({ coins: Math.round(15000 * scale(g) * Math.pow(l + 1, 1.3)), ess: 5 * (l + 1) });
export function upgradeGear(g: Game, id: string): string {
  const l = g.gear[id] || 0;
  if (l >= GEAR_MAX) return 'Já está no máximo!';
  const c = gearCost(g, l);
  if (g.coins < c.coins) return 'Moedas insuficientes.';
  if (g.ess < c.ess) return 'Precisa de ' + c.ess + ' de essência.';
  g.coins -= c.coins; g.ess -= c.ess; g.gear[id] = l + 1;
  return `${GEAR.find((x) => x.id === id)!.n} agora é nível ${l + 1}!`;
}

// ---------- Torneio semanal da Arena (contra jogadores simulados) ----------
const BOT_NAMES = ['Aurora', 'Drako', 'Lunara', 'Ferrão', 'Cinzas', 'Pirilampo', 'Vento', 'Brasa', 'Gelo', 'Trovão', 'Safira', 'Rubi', 'Sombra', 'Mística', 'Falcão', 'Titã', 'Névoa', 'Cometa', 'Lobo', 'Tigresa', 'Coral', 'Ônix', 'Faísca', 'Dragoa', 'Fênix'];
const hashStr = (t: string) => { let h = 7; for (const c of t) h = (h * 33 + c.charCodeAt(0)) % 1e9; return h; };
export function tourBots(wk: string, frac = 1): { n: string; p: number }[] {
  const r = rng(hashStr(wk));
  return BOT_NAMES.map((n) => {
    const fin = Math.round(40 + r() * r() * 1500 + r() * 200);
    return { n, p: Math.round(fin * Math.pow(Math.min(1, Math.max(0, frac)), 0.8)) };
  });
}
export function weekFrac(now = new Date()): number {
  const day = (now.getDay() + 6) % 7;
  return (day * 864e5 + now.getHours() * 36e5 + now.getMinutes() * 6e4) / (7 * 864e5);
}
export function tourBoard(g: Game, now = new Date()) {
  const rows = [...tourBots(g.tour.wk || weekKey(), weekFrac(now)).map((b) => ({ ...b, me: false })), { n: 'Você', p: g.tour.pts, me: true }];
  rows.sort((a, b) => b.p - a.p);
  return rows.map((r, i) => ({ ...r, rank: i + 1 }));
}
export function tourRoll(g: Game) {
  const wk = weekKey();
  if (g.tour.wk === wk) return;
  if (g.tour.wk && g.tour.pts > 0) {
    const rows = [...tourBots(g.tour.wk, 1), { n: 'Você', p: g.tour.pts }].sort((a, b) => b.p - a.p);
    const rank = rows.findIndex((r) => r.n === 'Você') + 1;
    let txt = `Torneio da semana passada: você ficou em ${rank}º lugar! `;
    if (rank === 1) txt += grant(g, { gems: 50, chest: 4 });
    else if (rank === 2) txt += grant(g, { gems: 30, chest: 3 });
    else if (rank === 3) txt += grant(g, { gems: 20, chest: 3 });
    else if (rank <= 10) txt += grant(g, { gems: 10, chest: 2 });
    else txt += grant(g, { gems: 3, chest: 1 });
    g.tourMsg = txt;
  }
  g.tour = { wk, pts: 0 };
}

// ---------- Jogo da Memória dos Ovos ----------
export const MEM_MS = 3 * 36e5;
export function memStart(g: Game, paid: boolean): boolean {
  const now = Date.now();
  if (paid) { if (g.gems < 2) return false; g.gems -= 2; }
  else { if (now < g.memT) return false; g.memT = now + MEM_MS; }
  return true;
}
export function memReward(g: Game, pairs: number): string {
  if (pairs <= 0) { g.treats++; return 'Nenhum par... ganhou 1 petisco.'; }
  if (pairs <= 2) return grant(g, { coins: 3000, sc: true });
  if (pairs <= 4) return grant(g, { coins: 10000, energy: 40, sc: true });
  if (pairs === 5) return grant(g, { gems: 3, chest: 2 });
  return grant(g, { gems: 8, chest: 3, ess: 10 });
}

// ---------- Skins dos dragões ----------
export const SKINS = [
  { id: 'ouro', n: 'Dourado Real', col: '#ffcf3a' }, { id: 'neon', n: 'Neon Ciano', col: '#27f2e6' },
  { id: 'rosa', n: 'Rosa Encantado', col: '#ff7ac8' }, { id: 'onix', n: 'Ônix Noturno', col: '#3b3b4f' },
  { id: 'esm', n: 'Esmeralda', col: '#1fc47a' }, { id: 'lava', n: 'Lava Viva', col: '#ff3b1f' },
  { id: 'gelo', n: 'Cristal de Gelo', col: '#bdf0ff' }, { id: 'cosmo', n: 'Cósmico', col: '#8a5cff' }, { id: 'saga', n: 'Dragão Sombrio', col: '#3a0f52' },
  { id: 'natal', n: 'Dragão Natalino', col: '#e5251f' }, { id: 'abobora', n: 'Dragão Abóbora', col: '#ff7a1a' }, { id: 'coelho', n: 'Dragão Coelhinho', col: '#f0b8ff' }, { id: 'folia', n: 'Dragão Folião', col: '#ff3ad0' }, { id: 'junina', n: 'Dragão Caipira', col: '#e8c040' },
];
export const SKIN_COST = 40;
export function buySkin(g: Game, id: string): string {
  if (g.skins.includes(id)) return 'Você já tem essa skin.';
  if (g.gems < SKIN_COST) return 'Precisa de ' + SKIN_COST + ' gemas.';
  g.gems -= SKIN_COST; g.skins.push(id); return 'Skin ' + SKINS.find((k) => k.id === id)!.n + ' desbloqueada!';
}
export function setSkin(g: Game, dragon: string, skin: string) {
  if (!skin) delete g.skinOf[dragon]; else if (g.skins.includes(skin)) g.skinOf[dragon] = skin;
}
export const dragonCol = (g: Game, id: string, base: string) => SKINS.find((k) => k.id === g.skinOf[id])?.col ?? base;

// ---------- Passe da Temporada (mensal, 30 níveis) ----------
export const PASS_XP = 60, PASS_MAX = 30, PASS_PRICE = 120;
export const seasonKey = () => new Date().toISOString().slice(0, 7);
export function passState(g: Game) { if (g.pass.sk !== seasonKey()) g.pass = { sk: seasonKey(), xp: 0, free: [], vip: false, got: [] }; return g.pass; }
export function passXp(g: Game, n: number) { passState(g).xp += n; }
export const passLvl = (g: Game) => Math.min(PASS_MAX, Math.floor(g.pass.xp / PASS_XP));
export const PASS_FREE = (l: number): any => (l % 5 === 0 ? { gems: 4 + l / 5, chest: 1 } : l % 2 ? { coins: 2500 * l, sc: true } : { energy: 20 + 2 * l });
export const PASS_VIP = (l: number): any => (l === 10 ? { skin: 'neon' } : l === 20 ? { skin: 'cosmo' } : l === 30 ? { skin: 'ouro', gems: 60 } : l % 5 === 0 ? { gems: 10, ess: 6, chest: 2 } : l % 2 ? { treats: 3, shield: 1 } : { ess: 3, energy: 40 });
export function passClaim(g: Game, l: number, vip: boolean): string {
  passState(g);
  if (l > passLvl(g)) return '';
  const list = vip ? g.pass.got : g.pass.free;
  if (list.includes(l) || (vip && !g.pass.vip)) return '';
  list.push(l);
  const r = vip ? PASS_VIP(l) : PASS_FREE(l);
  let t = grant(g, r);
  if (r.skin) { if (!g.skins.includes(r.skin)) g.skins.push(r.skin); t += (t ? ', ' : '') + 'skin ' + SKINS.find((k) => k.id === r.skin)!.n; }
  return 'Nível ' + l + ': ' + t;
}
export function passBuy(g: Game): boolean {
  passState(g);
  if (g.pass.vip || g.gems < PASS_PRICE) return false;
  g.gems -= PASS_PRICE; g.pass.vip = true; return true;
}

// ---------- Missões de skin: cumpra o desafio e ganhe uma skin ----------
export const SKIN_QUESTS: { id: string; skin: string; t: string; n: number; f: (g: Game) => number }[] = [
  { id: 'q1', skin: 'rosa', t: 'Vença 10 batalhas na Arena', n: 10, f: (g) => g.arena.wins },
  { id: 'q2', skin: 'esm', t: 'Gire 300 vezes', n: 300, f: (g) => g.spins },
  { id: 'q3', skin: 'onix', t: 'Liberte 3 dragões', n: 3, f: (g) => g.dragons.length },
  { id: 'q4', skin: 'gelo', t: 'Evolua um dragão até o nível 5', n: 5, f: (g) => Math.max(0, ...Object.values(g.dev)) },
  { id: 'q5', skin: 'lava', t: 'Suba as relíquias a 12 níveis no total', n: 12, f: (g) => Object.values(g.gear).reduce((a, b) => a + b, 0) },
  { id: 'q6', skin: 'ouro', t: 'Ache 4 dragões nas cavernas', n: 4, f: (g) => g.cave.dr.length },
];
export function claimSkinQuest(g: Game, id: string): string {
  const q = SKIN_QUESTS.find((x) => x.id === id);
  if (!q || g.sq.includes(id) || q.f(g) < q.n) return '';
  g.sq.push(id);
  if (!g.skins.includes(q.skin)) g.skins.push(q.skin);
  return 'Skin ' + SKINS.find((k) => k.id === q.skin)!.n + ' desbloqueada!';
}

// ---------- Mapa dos Dados (tabuleiro com 2 dados) ----------
export const DICE_MAX = 15, DICE_MS = 12 * 60000, DICE_PRICE = 4;
export const BOARD = ['start', 'coin', 'energy', 'gem', 'card', 'coin', 'trap', 'chest', 'coin', 'dice', 'energy', 'warp', 'gem', 'coin',
  'card', 'jack', 'coin', 'treat', 'trap', 'energy', 'chest', 'gem', 'coin', 'dice', 'card', 'energy', 'warp', 'coin'] as const;
export const DTILE: Record<string, { e: string; n: string }> = {
  start: { e: '🏁', n: 'Largada' }, coin: { e: '🪙', n: 'Moedas' }, energy: { e: '⚡', n: 'Energia' }, gem: { e: '💎', n: 'Gemas' },
  card: { e: '🃏', n: 'Carta' }, trap: { e: '🎅', n: 'Noel Mau' }, chest: { e: '🎁', n: 'Baú' }, dice: { e: '🎲', n: 'Dados' },
  warp: { e: '🌀', n: 'Portal' }, jack: { e: '👑', n: 'Jackpot' }, treat: { e: '🍖', n: 'Petiscos' },
};
export function diceState(g: Game, now = Date.now()) {
  const add = Math.floor((now - g.dice.t) / DICE_MS);
  const n = g.dice.n >= DICE_MAX ? g.dice.n : Math.min(DICE_MAX, g.dice.n + Math.max(0, add));
  return { n, next: n >= DICE_MAX ? 0 : DICE_MS - ((now - g.dice.t) % DICE_MS) };
}
export function buyDice(g: Game): boolean {
  if (g.gems < DICE_PRICE) return false;
  g.gems -= DICE_PRICE; g.dice.n = diceState(g).n + 3; g.dice.t = Date.now(); return true;
}
export type DiceOut = { a: number; b: number; from: number; to: number; path: number[]; lap: boolean; dbl: boolean; text: string; tile: string };
function tileEffect(g: Game, tile: string): string {
  switch (tile) {
    case 'coin': return grant(g, { coins: 4000, sc: true });
    case 'energy': return grant(g, { energy: 25 });
    case 'gem': return grant(g, { gems: 2 });
    case 'card': return grant(g, { chest: 1 });
    case 'chest': return grant(g, { chest: 2, energy: 20 });
    case 'dice': return grant(g, { dice: 2 });
    case 'treat': return grant(g, { treats: 3 });
    case 'jack': return grant(g, { coins: 40000, sc: true, gems: 8 });
    case 'trap': {
      if (g.shield > 0) return 'O Papai Noel Mau tentou roubar, mas seu escudo protegeu!';
      const loss = Math.min(Math.floor(g.coins * 0.05), Math.round(6000 * scale(g)));
      g.coins -= loss; return 'O Papai Noel Mau roubou ' + fmt(loss) + ' moedas!';
    }
    default: return '';
  }
}
export function rollDice(g: Game, now = Date.now()): DiceOut | null {
  const s = diceState(g, now);
  const free = flashNow()?.id === 'dados';
  if (s.n < 1 && !free) return null;
  if (!free) { g.dice.n = s.n - 1; g.dice.t = s.n >= DICE_MAX ? now : now - ((now - g.dice.t) % DICE_MS); }
  const a = 1 + Math.floor(Math.random() * 6), b = 1 + Math.floor(Math.random() * 6);
  const from = g.dice.pos, N = BOARD.length;
  const path: number[] = [];
  for (let i = 1; i <= a + b; i++) path.push((from + i) % N);
  let lap = from + a + b >= N;
  let to = path[path.length - 1];
  let tile = BOARD[to];
  const parts: string[] = [];
  if (tile === 'warp') {
    for (let i = 1; i <= 3; i++) path.push((to + i) % N);
    if (to + 3 >= N) lap = true;
    to = path[path.length - 1]; tile = BOARD[to];
    parts.push('🌀 Portal! Avançou 3 casas.');
  }
  g.dice.pos = to;
  parts.push(tileEffect(g, tile));
  if (lap) { g.dice.laps++; parts.push('🏁 Volta completa! ' + grant(g, { coins: 20000, sc: true, gems: 3, chest: 2 })); }
  const dbl = a === b;
  if (g.tal.sorte && Math.random() < 0.03 * g.tal.sorte) { g.dice.n++; parts.push('🍀 Sorte do Dragão! +1 dado.'); }
  if (dbl) { g.dice.n++; parts.push('🎲 Dados iguais! Jogue de novo de graça.'); }
  passXp(g, 2); dmProg(g, 'dice'); seaTok(g, 1);
  return { a, b, from, to, path, lap, dbl, tile, text: parts.filter(Boolean).join('\n') };
}

// ---------- Chefe Mundial semanal ----------
export const WBOSS = [
  { n: 'Hidra do Abismo', e: '🐍' }, { n: 'Colosso de Magma', e: '🌋' }, { n: 'Leviatã Gélido', e: '🐋' },
  { n: 'Titã Tempestuoso', e: '⛈️' }, { n: 'Rei Esqueleto', e: '💀' }, { n: 'Kraken Sombrio', e: '🐙' },
];
export const BOSS_HP = 5000000, BOSS_HIT_MS = 60 * 60000, BOSS_HITS_MAX = 5;
export const BOSS_TIERS = [
  { d: 3000, r: { gems: 5, chest: 1 } }, { d: 12000, r: { gems: 10, chest: 1, ess: 3 } }, { d: 40000, r: { gems: 20, chest: 2, ess: 6 } },
  { d: 110000, r: { gems: 35, chest: 3, ess: 10 } }, { d: 260000, r: { gems: 60, chest: 5, ess: 20 } },
];
export const wbossOf = (wk: string) => WBOSS[hashStr(wk) % WBOSS.length];
export function bossRoll(g: Game) {
  const wk = weekKey();
  if (g.boss.wk === wk) return;
  if (g.boss.wk) {
    const txt: string[] = [];
    BOSS_TIERS.forEach((t, i) => { if (g.boss.dmg >= t.d && !g.boss.got.includes(i)) txt.push(grant(g, t.r)); });
    if (txt.length) g.bossMsg = 'Chefe da semana passada: prêmios automáticos — ' + txt.join(' | ');
  }
  g.boss = { wk, dmg: 0, hits: Math.max(g.boss.hits, BOSS_HITS_MAX), t: Date.now(), got: [] };
}
export function bossHits(g: Game, now = Date.now()) {
  const add = Math.floor((now - g.boss.t) / BOSS_HIT_MS);
  const n = g.boss.hits >= BOSS_HITS_MAX ? g.boss.hits : Math.min(BOSS_HITS_MAX, g.boss.hits + Math.max(0, add));
  return { n, next: n >= BOSS_HITS_MAX ? 0 : BOSS_HIT_MS - ((now - g.boss.t) % BOSS_HIT_MS) };
}
export const bossCommunity = (g: Game, now = new Date()) => Math.min(BOSS_HP, Math.round(BOSS_HP * 0.88 * Math.pow(weekFrac(now), 0.9)) + g.boss.dmg);
export function bossAttack(g: Game): { dmg: number; crit: boolean } | null {
  const now = Date.now(), s = bossHits(g, now);
  const top = fighters(g).sort((a, b) => b.pow - a.pow).slice(0, 3);
  if (s.n < 1 || !top.length) return null;
  g.boss.hits = s.n - 1;
  g.boss.t = s.n >= BOSS_HITS_MAX ? now : g.boss.t + Math.floor((now - g.boss.t) / BOSS_HIT_MS) * BOSS_HIT_MS;
  const crit = Math.random() < 0.15;
  const dmg = Math.round(top.reduce((a, f) => a + f.pow, 0) * 3 * (0.85 + Math.random() * 0.35) * (crit ? 2 : 1) * (1 + 0.06 * (g.tal.caca || 0)) * (1 + 0.05 * (g.city.torre || 0)));
  g.boss.dmg += dmg; g.stat.boss++; passXp(g, 3); dmProg(g, 'boss');
  return { dmg, crit };
}
export function bossClaim(g: Game, i: number): string {
  const t = BOSS_TIERS[i];
  if (!t || g.boss.dmg < t.d || g.boss.got.includes(i)) return '';
  g.boss.got.push(i); return grant(g, t.r);
}

// ---------- Ninho do Dragão ----------
const NEST_H = 36e5;
const nestOf = (g: Game, id: string, now = Date.now()) => g.nest[id] || (g.nest[id] = { f: now, p: now - 20 * 60000, c: now, xp: 0 });
export const nestLvl = (g: { nest?: Record<string, { xp: number }> }, id: string) => Math.min(10, Math.floor(Math.sqrt(((g.nest || {})[id]?.xp || 0) / 6)));
export function nestMood(g: Game, id: string, now = Date.now()) {
  const n = g.nest[id]; if (!n) return 100;
  return Math.max(0, Math.min(100, Math.round(100 - ((now - n.f) / (6 * NEST_H)) * 50 - ((now - n.p) / (8 * NEST_H)) * 50)));
}
export const nestYield = (g: Game, id: string, now = Date.now()) => {
  const n = g.nest[id]; if (!n || nestMood(g, id, now) < 40) return 0;
  return Math.min(8, Math.floor((now - n.c) / (30 * 60000)));
};
export function nestFeed(g: Game, id: string): string {
  const n = nestOf(g, id);
  if (g.treats > 0) g.treats--; else { const c = Math.round(2500 * scale(g)); if (g.coins < c) return 'Sem petiscos nem moedas para a comida.'; g.coins -= c; }
  dmProg(g, 'nest'); n.f = Date.now(); n.xp += 5; return 'Barriguinha cheia! O dragão adorou.';
}
export function nestPlay(g: Game, id: string, now = Date.now()): string {
  const n = nestOf(g, id, now);
  if (now - n.p < 20 * 60000) return 'Ele ainda está cansado de brincar. Volte em ' + clock(20 * 60000 - (now - n.p)) + '.';
  n.p = now; n.xp += 3; return 'Que brincadeira divertida!';
}
export function nestCollect(g: Game, id: string, now = Date.now()): string {
  const y = nestYield(g, id, now);
  if (y < 1) return '';
  g.nest[id].c = now;
  return 'O dragão deixou um presente: ' + grant(g, { ess: y, coins: y * 1500, sc: true });
}

// ---------- Árvore de talentos ----------
export const TAL = [
  { id: 'fogo', n: 'Fogo Ardente', e: '🔥', d: '+5% de poder na Arena por nível' },
  { id: 'ouro', n: 'Faro de Ouro', e: '🪙', d: '+4% de moedas ganhas por nível' },
  { id: 'caca', n: 'Caçador de Chefes', e: '🎯', d: '+6% de dano no Chefe Mundial por nível' },
  { id: 'vigor', n: 'Vigor', e: '⚡', d: '+15 de energia máxima por nível' },
  { id: 'sorte', n: 'Sorte do Dragão', e: '🍀', d: '+3% de chance de ganhar dado extra por nível' },
];
export const TAL_MAX = 6;
export const talSpent = (g: Game) => Object.values(g.tal).reduce((a, b) => a + b, 0);
export const talPoints = (g: Game) => g.dragons.length * 2 + Math.floor(Object.values(g.dev).reduce((a, b) => a + b, 0) / 2) + g.cave.dr.length + Math.floor(g.lvl / 2) - talSpent(g);
export function talUp(g: Game, id: string): string {
  if ((g.tal[id] || 0) >= TAL_MAX) return 'Já está no máximo.';
  if (talPoints(g) < 1) return 'Sem pontos. Liberte e evolua dragões para ganhar mais.';
  g.tal[id] = (g.tal[id] || 0) + 1; return 'Talento melhorado!';
}
export function talReset(g: Game): boolean { if (g.gems < 10) return false; g.gems -= 10; g.tal = {}; return true; }

// ---------- Loja diária (muda todo dia) ----------
export const POOL = [
  { id: 'dados', n: '6 dados', e: '🎲', price: 6, r: { dice: 6 } },
  { id: 'energia', n: '150 de energia', e: '⚡', price: 5, r: { energy: 150 } },
  { id: 'essencia', n: '20 de essência', e: '🔮', price: 8, r: { ess: 20 } },
  { id: 'cartas', n: '3 cartas', e: '🃏', price: 7, r: { chest: 3 } },
  { id: 'petiscos', n: '8 petiscos', e: '🍖', price: 4, r: { treats: 8 } },
  { id: 'escudo', n: '2 escudos', e: '🛡️', price: 6, r: { shield: 2 } },
  { id: 'moedas', n: 'Cofre de moedas', e: '💰', price: 10, r: { coins: 60000, sc: true } },
  { id: 'skin', n: 'Skin do dia (barata)', e: '🎨', price: 25, r: {} },
  { id: 'reliquia', n: 'Relíquia +1 nível', e: '🗡️', price: 12, r: {} },
];
export const dailyOffers = () => {
  const r = rng(hashStr(dayKey()));
  const ids = POOL.map((_, i) => i);
  for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
  return ids.slice(0, 5).map((i) => POOL[i]);
};
export function buyDaily(g: Game, id: string): string {
  const k = dayKey();
  if (g.shop2.d !== k) g.shop2 = { d: k, b: [] };
  const o = dailyOffers().find((x) => x.id === id);
  if (!o || g.shop2.b.includes(id)) return 'Já comprado hoje.';
  if (g.gems < o.price) return 'Gemas insuficientes.';
  let text = '';
  if (id === 'skin') {
    const s = SKINS.find((x) => !g.skins.includes(x.id));
    if (!s) return 'Você já tem todas as skins!';
    g.skins.push(s.id); text = 'Skin ' + s.n;
  } else if (id === 'reliquia') {
    const gr = GEAR.filter((x) => (g.gear[x.id] || 0) < GEAR_MAX).sort((a, b) => (g.gear[a.id] || 0) - (g.gear[b.id] || 0))[0];
    if (!gr) return 'Todas as relíquias estão no máximo!';
    g.gear[gr.id] = (g.gear[gr.id] || 0) + 1; text = gr.n + ' nível ' + g.gear[gr.id];
  } else text = grant(g, o.r);
  g.gems -= o.price; g.shop2.b.push(id);
  return 'Comprado: ' + text;
}

// ---------- Pesca ----------
export const FISH_MAX = 5, FISH_MS = 20 * 60000;
export function fishState(g: Game, now = Date.now()) {
  const add = Math.floor((now - g.fish.t) / FISH_MS);
  const n = g.fish.n >= FISH_MAX ? g.fish.n : Math.min(FISH_MAX, g.fish.n + Math.max(0, add));
  return { n, next: n >= FISH_MAX ? 0 : FISH_MS - ((now - g.fish.t) % FISH_MS) };
}
export function fishCast(g: Game, now = Date.now()): boolean {
  const s = fishState(g, now);
  if (s.n < 1) return false;
  g.fish.n = s.n - 1; g.fish.t = s.n >= FISH_MAX ? now : g.fish.t + Math.floor((now - g.fish.t) / FISH_MS) * FISH_MS;
  return true;
}
export function fishReward(g: Game, ms: number): { fish: string; text: string } {
  if (ms > 1300) return { fish: '💨', text: 'O peixe escapou! Seja mais rápido.' };
  g.stat.fish++; dmProg(g, 'fish');
  if (ms < 380) {
    if (Math.random() < 0.12) return { fish: '🐉', text: 'PEIXE-DRAGÃO LENDÁRIO! ' + grant(g, { chest: 3, gems: 10 }) };
    return { fish: '🐠', text: 'Peixe raro! ' + grant(g, { gems: 3, ess: 4 }) };
  }
  if (ms < 800) return { fish: '🐟', text: 'Bom peixe! ' + grant(g, { coins: 8000, sc: true, energy: 20 }) };
  return { fish: '🥾', text: 'Pescou algo... ' + grant(g, { coins: 3000, sc: true }) };
}

// ---------- Dobro ou nada ----------
export const FLIP_PCT = [0.05, 0.1, 0.25];
export function flipPlay(g: Game, pct: number): { win: boolean; bet: number } | null {
  const bet = Math.min(Math.floor(g.coins * pct), Math.round(300000 * scale(g)));
  if (bet < 100) return null;
  const win = Math.random() < 0.48;
  g.coins += win ? bet : -bet;
  if (win) g.stat.flip++;
  return { win, bet };
}

// ---------- Títulos ----------
export const TITLES: { id: string; n: string; d: string; ok: (g: Game) => boolean }[] = [
  { id: 'novato', n: 'Novato', d: 'Todo mundo começa aqui', ok: () => true },
  { id: 'domador', n: 'Domador de Dragões', d: 'Liberte 3 dragões', ok: (g) => g.dragons.length >= 3 },
  { id: 'rei', n: 'Rei dos Dados', d: 'Complete 10 voltas no tabuleiro', ok: (g) => g.dice.laps >= 10 },
  { id: 'giro', n: 'Mestre do Giro', d: 'Gire 1.000 vezes', ok: (g) => g.spins >= 1000 },
  { id: 'gladiador', n: 'Gladiador', d: 'Vença 30 batalhas na Arena', ok: (g) => g.arena.wins >= 30 },
  { id: 'cacador', n: 'Caçador de Chefes', d: 'Ataque o Chefe Mundial 25 vezes', ok: (g) => g.stat.boss >= 25 },
  { id: 'pescador', n: 'Pescador Lendário', d: 'Pesque 30 peixes', ok: (g) => g.stat.fish >= 30 },
  { id: 'guardiao', n: 'Guardião do Ninho', d: 'Cuide dos dragões no Ninho', ok: (g) => Object.values(g.nest).reduce((a, n) => a + n.xp, 0) >= 100 },
  { id: 'explorador', n: 'Explorador', d: 'Ache 5 dragões nas cavernas', ok: (g) => g.cave.dr.length >= 5 },
  { id: 'apostador', n: 'Sortudo', d: 'Ganhe 10 vezes no Dobro ou Nada', ok: (g) => g.stat.flip >= 10 },
  { id: 'lenda', n: 'Lenda do Reino', d: 'Chegue ao nível 10 de vila', ok: (g) => g.lvl >= 10 },
];
export const titleName = (g: Game) => TITLES.find((t) => t.id === g.title)?.n || 'Novato';
export function setTitle(g: Game, id: string) { const t = TITLES.find((x) => x.id === id); if (t && t.ok(g)) g.title = id; }

// ---------- Campanha dos Reinos (40 fases com estrelas) ----------
export const CAMP_N = 40, CAMP_COST = 15;
const CAMP_EL = ['fogo', 'gelo', 'terra', 'raio', 'sombra', 'luz'];
const CAMP_NAMES = ['Goblin', 'Esqueleto', 'Lobo Sombrio', 'Golem', 'Harpia', 'Troll', 'Serpente', 'Cavaleiro Negro'];
export const campStage = (i: number) => {
  const boss = (i + 1) % 5 === 0;
  return { i, boss, el: CAMP_EL[i % CAMP_EL.length], n: boss ? 'Chefe ' + WORLDS[Math.floor(i / 5) % WORLDS.length].n : CAMP_NAMES[i % CAMP_NAMES.length] + ' ' + ['I', 'II', 'III', 'IV'][i % 4],
    pow: Math.round(70 * Math.pow(1.09, i) * (boss ? 1.6 : 1)), world: Math.floor(i / 5) };
};
export const campTeam = (g: Game) => fighters(g).sort((a, b) => b.pow - a.pow).slice(0, 3);
export function campFight(g: Game, i: number): { win: boolean; stars: number; P: number; E: number; text: string } | null {
  const done = g.camp.length;
  if (i < 0 || i >= CAMP_N || i > done) return null;
  const team = campTeam(g);
  if (!team.length || g.energy < CAMP_COST) return null;
  g.energy -= CAMP_COST;
  const e = campStage(i);
  const P = Math.round(team.reduce((a, f) => a + f.pow * mult(f.el, e.el), 0) * (0.9 + Math.random() * 0.25));
  const E = e.pow * 3;
  const r = P / E;
  const stars = r >= 1.9 ? 3 : r >= 1.4 ? 2 : r >= 1 ? 1 : 0;
  if (!stars) return { win: false, stars: 0, P, E, text: 'Derrota... Evolua os dragões ou monte um time melhor.' };
  const old = g.camp[i] || 0;
  let text = '';
  if (i === done) g.camp.push(stars); else if (stars > old) g.camp[i] = stars;
  passXp(g, 2); dmProg(g, 'camp');
  if (old === 0) text = grant(g, e.boss ? { gems: 10, chest: 2, ess: 5 } : { gems: 2, chest: 1 });
  else if (stars > old) text = grant(g, { gems: stars - old });
  else text = grant(g, { coins: 2500, sc: true });
  return { win: true, stars, P, E, text };
}

// ---------- Berçário: cruzar dois dragões para criar um híbrido ----------
export const NUR_MS = 2 * 36e5, HY_MAX = 8;
const rawPow = (g: Game, id: string): number => {
  const d = DRAGONS.find((x) => x.id === id); if (d) return 100 + DRAGONS.indexOf(d) * 45;
  const c = CAVE_DRAGONS.find((x) => x.id === id); if (c) return ({ Comum: 80, Raro: 130, Épico: 200, Lendário: 320 } as Record<string, number>)[c.ra] ?? 80;
  return g.hy.find((h) => h.id === id)?.pow ?? 80;
};
const mixCol = (a: string, b: string) => '#' + [1, 3, 5].map((i) => Math.round((parseInt(a.slice(i, i + 2), 16) + parseInt(b.slice(i, i + 2), 16)) / 2).toString(16).padStart(2, '0')).join('');
export const hyId = (a: string, b: string) => 'h_' + [a, b].sort().join('_');
export function breedStart(g: Game, a: string, b: string): string {
  const fs = fighters(g), fa = fs.find((f) => f.id === a), fb = fs.find((f) => f.id === b);
  if (g.nur) return 'O berçário já está ocupado.';
  if (!fa || !fb || a === b) return 'Escolha dois dragões diferentes.';
  if (g.hy.length >= HY_MAX) return 'Limite de híbridos atingido.';
  if (g.hy.some((h) => h.id === hyId(a, b))) return 'Esse cruzamento já existe.';
  const co = Math.round(20000 * scale(g));
  if (g.ess < 15) return 'Precisa de 15 de essência.';
  if (g.coins < co) return 'Moedas insuficientes.';
  g.ess -= 15; g.coins -= co; g.nur = { a, b, t: Date.now() + NUR_MS };
  return 'Um ovo híbrido foi colocado no berçário!';
}
export function breedSpeed(g: Game): boolean { if (!g.nur || g.gems < 6) return false; g.gems -= 6; g.nur.t = Date.now(); return true; }
export function breedHatch(g: Game, now = Date.now()): string {
  if (!g.nur || now < g.nur.t) return '';
  const fs = fighters(g), fa = fs.find((f) => f.id === g.nur!.a), fb = fs.find((f) => f.id === g.nur!.b);
  const { a, b } = g.nur; g.nur = null;
  if (!fa || !fb) return '';
  const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
  const na = fa.n.toLowerCase(), nb = fb.n.toLowerCase();
  const name = cap(na.slice(0, Math.ceil(na.length / 2)) + nb.slice(Math.floor(nb.length / 2)));
  const h = { id: hyId(a, b), n: name, col: mixCol(fa.col, fb.col), el: fa.el, pow: Math.round(((rawPow(g, a) + rawPow(g, b)) / 2) * 1.2) };
  g.hy.push(h);
  return 'Nasceu o dragão híbrido ' + name + '!';
}

// ---------- Cofre do Dragão ----------
export const cofreMax = (g: Game) => Math.round(80000 * scale(g));
export function cofreClaim(g: Game): string {
  if (g.cofre < cofreMax(g) * 0.2) return '';
  const v = Math.min(g.cofre, cofreMax(g)), gems = 1 + Math.floor((5 * v) / cofreMax(g));
  g.cofre = 0; g.coins += v; g.gems += gems;
  return `${fmt(v)} moedas e ${gems} gemas`;
}

// ---------- Quiz diário do reino ----------
export const QUIZ: { q: string; o: string[]; a: number }[] = [
  { q: 'Qual é a capital do Brasil?', o: ['Rio de Janeiro', 'Brasília', 'São Paulo', 'Salvador'], a: 1 },
  { q: 'Quantos lados tem um hexágono?', o: ['5', '6', '7', '8'], a: 1 },
  { q: 'Qual planeta é conhecido como Planeta Vermelho?', o: ['Vênus', 'Júpiter', 'Marte', 'Saturno'], a: 2 },
  { q: 'Qual animal é símbolo da China e come bambu?', o: ['Panda', 'Coala', 'Tigre', 'Macaco'], a: 0 },
  { q: 'Quanto é 7 x 8?', o: ['54', '56', '58', '64'], a: 1 },
  { q: 'Qual oceano fica entre a América e a Europa?', o: ['Pacífico', 'Índico', 'Atlântico', 'Ártico'], a: 2 },
  { q: 'Qual é o maior animal do mundo?', o: ['Elefante', 'Baleia-azul', 'Girafa', 'Tubarão-baleia'], a: 1 },
  { q: 'Qual é o rio mais extenso do Brasil?', o: ['São Francisco', 'Paraná', 'Amazonas', 'Tocantins'], a: 2 },
  { q: 'Em que continente fica o Egito?', o: ['Ásia', 'África', 'Europa', 'Oceania'], a: 1 },
  { q: 'Quantos minutos tem uma hora?', o: ['30', '45', '60', '100'], a: 2 },
  { q: 'Qual é o gás que respiramos para viver?', o: ['Oxigênio', 'Hélio', 'Carbono', 'Nitrogênio'], a: 0 },
  { q: 'Qual é a cor que resulta de azul + amarelo?', o: ['Roxo', 'Laranja', 'Verde', 'Marrom'], a: 2 },
  { q: 'Quantos dias tem um ano comum?', o: ['360', '364', '365', '366'], a: 2 },
  { q: 'Qual instrumento tem teclas brancas e pretas?', o: ['Violão', 'Piano', 'Flauta', 'Bateria'], a: 1 },
  { q: 'Qual é o maior planeta do Sistema Solar?', o: ['Terra', 'Saturno', 'Júpiter', 'Netuno'], a: 2 },
  { q: 'Quem pintou a Mona Lisa?', o: ['Van Gogh', 'Leonardo da Vinci', 'Picasso', 'Michelangelo'], a: 1 },
  { q: 'Qual é o resultado de 100 ÷ 4?', o: ['20', '24', '25', '40'], a: 2 },
  { q: 'Qual animal bota ovos e produz leite? (curiosidade)', o: ['Ornitorrinco', 'Cachorro', 'Vaca', 'Gato'], a: 0 },
  { q: 'Em qual país fica a Torre Eiffel?', o: ['Itália', 'Espanha', 'França', 'Alemanha'], a: 2 },
  { q: 'Qual é o menor número primo?', o: ['0', '1', '2', '3'], a: 2 },
  { q: 'Quantos continentes existem (modelo mais usado no Brasil)?', o: ['5', '6', '7', '8'], a: 1 },
  { q: 'Qual é o satélite natural da Terra?', o: ['Sol', 'Lua', 'Marte', 'Vênus'], a: 1 },
  { q: 'Qual esporte usa uma cesta e uma bola laranja?', o: ['Vôlei', 'Basquete', 'Tênis', 'Futebol'], a: 1 },
  { q: 'Qual a água em estado sólido?', o: ['Vapor', 'Gelo', 'Nuvem', 'Orvalho'], a: 1 },
];
export const quizToday = () => {
  const r = rng(hashStr(dayKey() + 'q')), ids = QUIZ.map((_, i) => i);
  for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
  return ids.slice(0, 3).map((i) => QUIZ[i]);
};
export const quizState = (g: Game) => (g.quiz.d === dayKey() ? g.quiz : { d: dayKey(), i: 0, ok: 0 });
export function quizAnswer(g: Game, c: number): { right: boolean; text: string } | null {
  const q = quizState(g);
  if (q.i >= 3) return null;
  const item = quizToday()[q.i];
  const right = c === item.a;
  dmProg(g, 'quiz');
  let text = right ? grant(g, { coins: 5000, sc: true, gems: 1 }) : 'Resposta certa: ' + item.o[item.a];
  g.quiz = { d: q.d, i: q.i + 1, ok: q.ok + (right ? 1 : 0) };
  if (g.quiz.i >= 3 && g.quiz.ok === 3) text += ' · Acertou tudo! ' + grant(g, { chest: 2, gems: 3 });
  return { right, text };
}

// ---------- Masmorra sem fim (roguelike) ----------
export const DG_COST = 20;
export const DG_BUFFS: Record<string, { n: string; e: string; d: string }> = {
  fogo: { n: 'Fogo Voraz', e: '🔥', d: '+25% de dano' },
  escudo: { n: 'Escamas de Ferro', e: '🛡️', d: '-15% de dano recebido' },
  cura: { n: 'Sopro Vital', e: '💚', d: 'Cura 30% agora e +10% a cada sala' },
  vida: { n: 'Coração de Dragão', e: '❤️', d: '+30% de vida máxima' },
  sorte: { n: 'Olho de Ouro', e: '🍀', d: '+20% nos prêmios finais' },
  vampiro: { n: 'Presas de Sangue', e: '🧛', d: 'Cura 15% do dano causado' },
};
const dgOffer = () => Object.keys(DG_BUFFS).sort(() => Math.random() - 0.5).slice(0, 3);
export const dgEnemy = (room: number) => { const boss = (room + 1) % 5 === 0; return { boss, n: boss ? 'Guardião da sala ' + (room + 1) : 'Monstro ' + (room + 1), pow: Math.round(55 * Math.pow(1.12, room) * (boss ? 1.7 : 1)) }; };
export function dgStart(g: Game, fid: string): boolean {
  const f = fighters(g).find((x) => x.id === fid);
  if (!f || g.dg.run || g.energy < DG_COST) return false;
  g.energy -= DG_COST;
  g.dg.run = { room: 0, hp: f.pow * 6, maxhp: f.pow * 6, fid, buffs: {}, offer: [], log: 'Você entrou na masmorra. Boa sorte!', won: 0 };
  return true;
}
function dgReward(g: Game, rooms: number, mult: number): string {
  const sorte = 1 + 0.2 * ((g.dg.run?.buffs.sorte) || 0);
  const m = mult * sorte;
  const gems = Math.floor((rooms / 3) * m), ess = Math.floor((rooms / 4) * m);
  const r: any = { coins: Math.round(3000 * rooms * m), sc: true };
  if (gems) r.gems = gems;
  if (ess) r.ess = ess;
  if (rooms >= 10) r.chest = Math.round(2 * mult);
  if (rooms >= 20) r.chest = Math.round(4 * mult);
  return grant(g, r);
}
export function dgFight(g: Game): { win: boolean; text: string } | null {
  const r = g.dg.run; if (!r || r.offer.length) return null;
  const f = fighters(g).find((x) => x.id === r.fid); if (!f) { g.dg.run = null; return null; }
  const e = dgEnemy(r.room);
  let ehp = e.pow * 4, dealt = 0, taken = 0;
  const atk = f.pow * (1 + 0.25 * (r.buffs.fogo || 0)), red = Math.min(0.6, 0.15 * (r.buffs.escudo || 0));
  for (let i = 0; i < 40 && ehp > 0 && r.hp > 0; i++) {
    const d = Math.round(atk * (0.85 + Math.random() * 0.3)), td = Math.round(e.pow * (0.85 + Math.random() * 0.3) * (1 - red));
    ehp -= d; dealt += d; if (r.buffs.vampiro) r.hp = Math.min(r.maxhp, r.hp + d * 0.15 * r.buffs.vampiro);
    if (ehp > 0) { r.hp -= td; taken += td; }
  }
  if (r.hp <= 0 || ehp > 0) {
    const rooms = r.room; const t = rooms > 0 ? dgReward(g, rooms, 0.5) : 'nada';
    g.dg.best = Math.max(g.dg.best, rooms); g.dg.run = null;
    return { win: false, text: `Você caiu na sala ${rooms + 1}. Prêmio de consolação: ${t}` };
  }
  r.room++; r.won++;
  r.hp = Math.min(r.maxhp, r.hp + r.maxhp * 0.1 * (1 + (r.buffs.cura || 0)));
  g.dg.best = Math.max(g.dg.best, r.room);
  r.offer = dgOffer();
  r.log = `${e.n} derrotado! (causou ${fmt(dealt)}, sofreu ${fmt(taken)}). Escolha um bônus.`;
  passXp(g, 1); dmProg(g, 'dg');
  return { win: true, text: r.log };
}
export function dgPick(g: Game, b: string) {
  const r = g.dg.run; if (!r || !r.offer.includes(b)) return;
  r.buffs[b] = (r.buffs[b] || 0) + 1; r.offer = [];
  if (b === 'vida') { r.maxhp = Math.round(r.maxhp * 1.3); r.hp = Math.round(r.hp * 1.3); }
  if (b === 'cura') r.hp = Math.min(r.maxhp, r.hp + r.maxhp * 0.3);
}
export function dgRetire(g: Game): string {
  const r = g.dg.run; if (!r) return '';
  const t = r.room > 0 ? dgReward(g, r.room, 1) : 'nada';
  g.dg.best = Math.max(g.dg.best, r.room); g.dg.run = null; return `Você saiu vivo da sala ${r.room}. Prêmios: ${t}`;
}

// ---------- Cidade dos Dragões ----------
export const CITY = [
  { id: 'forja', n: 'Forja Dracônica', e: '⚒️', d: '+4% de poder de todos os dragões por nível' },
  { id: 'torre', n: 'Torre de Vigia', e: '🗼', d: '+5% de dano no Chefe Mundial por nível' },
  { id: 'mercado', n: 'Grande Mercado', e: '🏪', d: '+3% de moedas ganhas por nível' },
  { id: 'fonte', n: 'Fonte de Energia', e: '⛲', d: '+10 de energia máxima por nível' },
  { id: 'cofre', n: 'Cofre Real', e: '🏦', d: '+5% de enchimento do Cofre por nível' },
];
export const CITY_MAX = 8;
export const cityCost = (g: Game, l: number) => ({ coins: Math.round(25000 * scale(g) * Math.pow(l + 1, 1.5)), ess: 4 * (l + 1) });
export function cityUp(g: Game, id: string): string {
  const l = g.city[id] || 0;
  if (l >= CITY_MAX) return 'Nível máximo!';
  const c = cityCost(g, l);
  if (g.coins < c.coins) return 'Moedas insuficientes.';
  if (g.ess < c.ess) return 'Precisa de ' + c.ess + ' de essência.';
  g.coins -= c.coins; g.ess -= c.ess; g.city[id] = l + 1; return 'Construção melhorada para o nível ' + (l + 1) + '!';
}

// ---------- Saga do Dragão Sombrio (história com escolhas) ----------
export const SAGA: { t: string; text: string; need: string; n: number; f: (g: Game) => number; ch: [string, any][] }[] = [
  { t: 'A Sombra desperta', text: 'Uma sombra escura cobre o céu do reino. Os aldeões dizem que o Dragão Sombrio acordou depois de mil anos. O Conselho pede que você prove sua coragem.', need: 'Gire 50 vezes', n: 50, f: (g) => g.spins, ch: [['Ir à frente com bravura (moedas)', { coins: 30000, sc: true }], ['Estudar o inimigo (essência)', { ess: 8 }]] },
  { t: 'O primeiro aliado', text: 'Na estrada, um velho mago oferece um mapa das terras sombrias, mas pede ajuda com os monstros do caminho.', need: 'Ganhe 3 estrelas na Campanha', n: 3, f: (g) => g.camp.reduce((a, b) => a + b, 0), ch: [['Aceitar o mapa (dados)', { dice: 5 }], ['Recusar e seguir sozinho (gemas)', { gems: 6 }]] },
  { t: 'Os ovos antigos', text: 'Nas ruínas há ovos de dragões esquecidos. Cuidar deles pode trazer um aliado poderoso.', need: 'Tenha 2 dragões', n: 2, f: (g) => g.dragons.length + g.cave.dr.length, ch: [['Levar os ovos ao ninho (petiscos)', { treats: 6 }], ['Guardar para vender (moedas)', { coins: 50000, sc: true }]] },
  { t: 'A ponte dos duelos', text: 'O Guardião da ponte só deixa passar quem enfrentar o chefe da semana.', need: 'Ataque o Chefe Mundial 5 vezes', n: 5, f: (g) => g.stat.boss, ch: [['Lutar com honra (cartas)', { chest: 2 }], ['Usar astúcia (energia)', { energy: 120 }]] },
  { t: 'O tabuleiro do destino', text: 'Um antigo tabuleiro mágico guarda a chave do covil. É preciso dar duas voltas completas.', need: 'Complete 2 voltas nos Dados', n: 2, f: (g) => g.dice.laps, ch: [['Pegar a chave de ouro (gemas)', { gems: 10 }], ['Pegar o amuleto (escudos)', { shield: 2, ess: 6 }]] },
  { t: 'O covil final', text: 'O Dragão Sombrio ruge no fundo da caverna. Seus dragões, criados com carinho, estão ao seu lado. É hora de decidir o destino do reino.', need: 'Cuide dos dragões no Ninho (30 de XP)', n: 30, f: (g) => Object.values(g.nest).reduce((a, n) => a + n.xp, 0), ch: [['Domar o Dragão Sombrio (skin lendária + 30 gemas)', { gems: 30, skin: 'saga' }], ['Selar a sombra para sempre (skin + 60 mil moedas)', { coins: 60000, sc: true, skin: 'saga' }]] },
];
export function sagaChoose(g: Game, i: number): string {
  const c = SAGA[g.saga.ch];
  if (!c || c.f(g) < c.n || !c.ch[i]) return '';
  const r = { ...c.ch[i][1] }; const sk = r.skin; delete r.skin;
  let t = grant(g, r);
  if (sk && !g.skins.includes(sk)) { g.skins.push(sk); t += ' + skin Dragão Sombrio'; }
  g.saga.picks.push(i); g.saga.ch++; return t;
}

// ---------- Dragão companheiro ----------
export function compTap(g: Game, now = Date.now()): string {
  if (!g.dragons.length || now < g.comp.t) return '';
  g.comp.t = now + 30 * 60000;
  const opts = [{ coins: 2500, sc: true }, { energy: 12 }, { gems: 1 }, { treats: 1 }, { ess: 1 }];
  return 'O dragão achou: ' + grant(g, opts[Math.floor(Math.random() * opts.length)]);
}

// ---------- Troca de cartas repetidas ----------
export const TRADE_COST = 3, TRADE_DAY = 3;
export const tradeSurplus = (g: Game) => Object.values(g.cards).reduce((a, n) => a + Math.max(0, n - 1), 0);
export const tradeOffers = (g: Game) => {
  const miss = CARDS.filter((c) => !g.cards[c.id]);
  const r = rng(hashStr(dayKey() + 't'));
  return miss.map((c) => ({ c, k: r() })).sort((a, b) => a.k - b.k).slice(0, 3).map((x) => x.c);
};
export function tradeBuy(g: Game, id: string): string {
  if (g.trade.d !== dayKey()) g.trade = { d: dayKey(), n: 0 };
  if (g.trade.n >= TRADE_DAY) return 'Limite de trocas de hoje atingido.';
  if (g.cards[id]) return 'Você já tem essa carta.';
  if (tradeSurplus(g) < TRADE_COST) return 'Precisa de ' + TRADE_COST + ' cartas repetidas.';
  let need = TRADE_COST;
  for (const k of Object.keys(g.cards).sort((a, b) => g.cards[b] - g.cards[a])) { while (need > 0 && g.cards[k] > 1) { g.cards[k]--; need--; } }
  g.cards[id] = 1; g.trade.n++;
  return 'Troca feita! Nova carta: ' + CARDS.find((c) => c.id === id)!.n;
}

// ---------- Eventos de temporada (Natal, Halloween, Páscoa, Carnaval, Festa Junina) ----------
const easter = (y: number) => {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), gg = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - gg + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(y, mo - 1, da);
};
const addD = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export type Season = { id: string; n: string; e: string; skin: string; fall: string[]; start: Date; end: Date };
export const seasonsOf = (y: number): Season[] => {
  const E = easter(y), C = addD(E, -47);
  return [
    { id: 'natal', n: 'Festa de Natal', e: '🎄', skin: 'natal', fall: ['❄', '🎄', '⭐'], start: new Date(y, 11, 1), end: new Date(y + 1, 0, 7) },
    { id: 'natal', n: 'Festa de Natal', e: '🎄', skin: 'natal', fall: ['❄', '🎄', '⭐'], start: new Date(y - 1, 11, 1), end: new Date(y, 0, 7) },
    { id: 'carnaval', n: 'Carnaval dos Dragões', e: '🎭', skin: 'folia', fall: ['🎉', '🎭', '🎊'], start: addD(C, -4), end: addD(C, 4) },
    { id: 'pascoa', n: 'Páscoa Mágica', e: '🐰', skin: 'coelho', fall: ['🥚', '🐰', '🌷'], start: addD(E, -10), end: addD(E, 2) },
    { id: 'junina', n: 'Festa Junina', e: '🌽', skin: 'junina', fall: ['🎈', '🌽', '🔥'], start: new Date(y, 5, 8), end: new Date(y, 6, 5) },
    { id: 'halloween', n: 'Noite das Abóboras', e: '🎃', skin: 'abobora', fall: ['🎃', '🦇', '👻'], start: new Date(y, 9, 15), end: new Date(y, 10, 3) },
  ];
};
export const seasonNow = (d = new Date()): Season | null => [...seasonsOf(d.getFullYear())].find((s) => d >= s.start && d < s.end) || null;
export const seasonNext = (d = new Date()): Season => {
  const all = [...seasonsOf(d.getFullYear()), ...seasonsOf(d.getFullYear() + 1)].filter((s) => s.start > d).sort((a, b) => a.start.getTime() - b.start.getTime());
  return all[0];
};
export const SEA_REW: { t: number; r: any }[] = [
  { t: 20, r: { gems: 3 } }, { t: 50, r: { chest: 2 } }, { t: 100, r: { gems: 8, ess: 5 } },
  { t: 200, r: { chest: 3, coins: 80000, sc: true } }, { t: 350, r: { gems: 15, ess: 10 } }, { t: 500, r: { gems: 20, skin: true } },
];
export function seaTok(g: Game, n: number) {
  const s = seasonNow(); if (!s) return;
  if (g.sea.id !== s.id + s.start.getFullYear()) g.sea = { id: s.id + s.start.getFullYear(), tok: 0, got: [] };
  g.sea.tok += n;
}
export function seaState(g: Game) {
  const s = seasonNow(); if (!s) return { s: null, tok: 0, got: [] as number[] };
  if (g.sea.id !== s.id + s.start.getFullYear()) g.sea = { id: s.id + s.start.getFullYear(), tok: 0, got: [] };
  return { s, tok: g.sea.tok, got: g.sea.got };
}
export function seaClaim(g: Game, i: number): string {
  const st = seaState(g), rw = SEA_REW[i];
  if (!st.s || !rw || st.tok < rw.t || g.sea.got.includes(i)) return '';
  g.sea.got.push(i);
  const r = { ...rw.r }; const sk = r.skin; delete r.skin;
  let t = grant(g, r);
  if (sk) { if (!g.skins.includes(st.s.skin)) g.skins.push(st.s.skin); t += ' + skin ' + SKINS.find((k) => k.id === st.s!.skin)?.n; }
  return t;
}

// ---------- Desafios diários com sequência ----------
export const DM_POOL = [
  { id: 'spin', t: 'Gire 30 vezes', n: 30, r: { coins: 8000, sc: true } },
  { id: 'arena', t: 'Vença 3 batalhas na Arena', n: 3, r: { gems: 2 } },
  { id: 'fish', t: 'Pesque 2 peixes', n: 2, r: { ess: 3 } },
  { id: 'dice', t: 'Jogue os dados 5 vezes', n: 5, r: { energy: 30 } },
  { id: 'boss', t: 'Ataque o Chefe Mundial 2 vezes', n: 2, r: { gems: 2 } },
  { id: 'quiz', t: 'Responda 3 perguntas do Quiz', n: 3, r: { coins: 6000, sc: true } },
  { id: 'camp', t: 'Vença 2 fases da Campanha', n: 2, r: { energy: 40 } },
  { id: 'dg', t: 'Vença 3 salas da Masmorra', n: 3, r: { ess: 3 } },
  { id: 'nest', t: 'Cuide do Ninho 2 vezes', n: 2, r: { treats: 2 } },
  { id: 'fly', t: 'Faça 1 voo com o dragão', n: 1, r: { gems: 1, energy: 20 } },
];
const dmFix = (g: Game) => { if (g.dm.d !== dayKey()) g.dm = { d: dayKey(), p: {}, c: [], all: false, streak: g.dm.streak, ld: g.dm.ld }; return g.dm; };
export const dmToday = () => {
  const r = rng(hashStr(dayKey() + 'dm')), ids = DM_POOL.map((_, i) => i);
  for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
  return ids.slice(0, 5).map((i) => DM_POOL[i]);
};
export const dmState = (g: Game) => dmFix(g);
export function dmProg(g: Game, k: string, n = 1) { const d = dmFix(g); d.p[k] = (d.p[k] || 0) + n; }
export function dmClaim(g: Game, id: string): string {
  const d = dmFix(g), q = dmToday().find((x) => x.id === id);
  if (!q || d.c.includes(id) || (d.p[id] || 0) < q.n) return '';
  d.c.push(id); seaTok(g, 5);
  return grant(g, q.r);
}
export function dmAll(g: Game): string {
  const d = dmFix(g);
  if (d.all || d.c.length < 5) return '';
  d.all = true;
  d.streak = d.ld === dayKey(-1) ? d.streak + 1 : 1; d.ld = dayKey();
  const s = Math.min(d.streak, 7);
  return `Sequência de ${d.streak} dia(s)! ` + grant(g, { gems: 4 + s, chest: 1 + Math.floor(s / 3), ess: 2 * s });
}

// ---------- Cassino de cartas: Maior ou Menor ----------
export const CAS_DAY = 10;
export const casCost = (g: Game) => Math.round(2000 * scale(g));
export const casState = (g: Game) => { if (g.cas.d !== dayKey()) g.cas = { d: dayKey(), n: 0, run: null }; return g.cas; };
const draw = () => 1 + Math.floor(Math.random() * 13);
export function casStart(g: Game): boolean {
  const c = casState(g), cost = casCost(g);
  if (c.run || c.n >= CAS_DAY || g.coins < cost) return false;
  g.coins -= cost; c.n++; c.run = { pot: cost, card: draw(), n: 0 }; return true;
}
export function casGuess(g: Game, hi: boolean): { next: number; res: 'win' | 'lose' | 'tie'; pot: number } | null {
  const c = casState(g); if (!c.run) return null;
  const nx = draw(), cur = c.run.card;
  c.run.card = nx;
  if (nx === cur) return { next: nx, res: 'tie', pot: c.run.pot };
  const ok = hi ? nx > cur : nx < cur;
  if (!ok) { c.run = null; return { next: nx, res: 'lose', pot: 0 }; }
  c.run.pot = Math.round(c.run.pot * 1.35); c.run.n++;
  return { next: nx, res: 'win', pot: c.run.pot };
}
export function casCash(g: Game): number {
  const c = casState(g); if (!c.run || c.run.n < 1) return 0;
  const p = c.run.pot; g.coins += p; c.run = null; return p;
}

// ---------- Voo do Dragão (minijogo) ----------
export const FLY_FREE = 3;
export const flyState = (g: Game) => { if (g.fly.d !== dayKey()) g.fly = { d: dayKey(), n: 0, best: g.fly.best }; return g.fly; };
export function flyStart(g: Game): boolean {
  const f = flyState(g);
  if (f.n >= FLY_FREE) { if (g.gems < 2) return false; g.gems -= 2; }
  f.n++; return true;
}
export function flyEnd(g: Game, dist: number, coins: number): string {
  const f = flyState(g); f.best = Math.max(f.best, dist);
  dmProg(g, 'fly'); seaTok(g, 1);
  const r: any = { coins: coins * 500, sc: true };
  if (dist >= 30) r.energy = 20;
  if (dist >= 60) r.gems = 2;
  if (dist >= 100) { r.chest = 1; r.ess = 3; }
  return grant(g, r);
}


// ---------- Clã do Dragão (offline, membros são personagens do jogo) ----------
export const CLAN_BOTS = ['Draco', 'Lyra', 'Kael', 'Mira', 'Thorn', 'Zara'];
export const CLAN_TIERS: { n: number; r: any; t: string }[] = [
  { n: 1500, r: { coins: 40000, sc: true }, t: 'Bronze' },
  { n: 4000, r: { gems: 12, chest: 1 }, t: 'Prata' },
  { n: 8000, r: { gems: 25, chest: 2, ess: 6 }, t: 'Ouro' },
  { n: 14000, r: { gems: 50, chest: 3, dice: 8 }, t: 'Lendário' },
];
export function clanRoll(g: Game) {
  const wk = weekKey();
  if (g.clan.wk === wk) return;
  g.clan.wk = wk; g.clan.s0 = g.spins; g.clan.a0 = g.stats.attacks; g.clan.got = [];
}
const hsh = (str: string) => { let h = 7; for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 100003; return h; };
export function clanState(g: Game) {
  const dow = (new Date().getDay() + 6) % 7, prog = Math.min(1, (dow + new Date().getHours() / 24) / 7);
  const mine = Math.max(0, g.spins - g.clan.s0) + 5 * Math.max(0, g.stats.attacks - g.clan.a0);
  const bots = CLAN_BOTS.map((n, i) => ({ n, p: Math.floor((1200 + (hsh(g.clan.wk + n) % 1800)) * prog) }));
  const total = mine + bots.reduce((a, b) => a + b.p, 0);
  return { mine, bots, total };
}
export function clanClaim(g: Game, i: number): string {
  const st = clanState(g), t = CLAN_TIERS[i];
  if (!t || g.clan.got.includes(i)) return 'Já recebido.';
  if (st.total < t.n) return 'O clã ainda não chegou nessa meta.';
  if (i > 0 && !g.clan.got.includes(i - 1)) return 'Receba a meta anterior primeiro.';
  g.clan.got.push(i);
  return 'Prêmio do clã: ' + grant(g, t.r);
}


// ---------- Templo: runas, oráculo diário e mina ----------
export const RUNES = [
  { id: 'fogo', n: 'Runa do Fogo', e: '🔥' }, { id: 'gelo', n: 'Runa do Gelo', e: '❄️' }, { id: 'raio', n: 'Runa do Raio', e: '⚡' },
  { id: 'terra', n: 'Runa da Terra', e: '🌿' }, { id: 'luz', n: 'Runa da Luz', e: '✨' },
];
export const RUNE_MAX = 10;
export const runeCost = (l: number) => ({ ess: 3 + l * 2, coins: 20000 * (l + 1) * (l + 1) });
export function runeUp(g: Game, id: string): string {
  const l = g.tpl.runes[id] || 0;
  if (l >= RUNE_MAX) return 'Runa no nível máximo!';
  const c = runeCost(l);
  if (g.ess < c.ess) return 'Precisa de ' + c.ess + ' de essência.';
  if (g.coins < c.coins) return 'Moedas insuficientes.';
  g.ess -= c.ess; g.coins -= c.coins; g.tpl.runes[id] = l + 1;
  return 'Runa melhorada! Bônus total de moedas: +' + 2 * runeLv(g) + '%.';
}
export function oracle(g: Game): string {
  const d = dayKey();
  if (g.tpl.orac === d) return 'O oráculo só fala uma vez por dia.';
  g.tpl.orac = d;
  const r = Math.random();
  const pr = r < 0.3 ? { coins: 60000, sc: true } : r < 0.5 ? { gems: 8 } : r < 0.7 ? { energy: 80 } : r < 0.85 ? { dice: 4 } : r < 0.95 ? { ess: 5 } : { gems: 25, chest: 2 };
  return '🔮 O oráculo revela: ' + grant(g, pr);
}
export const MINE_MAX = 10;
export const mineRate = (g: Game) => Math.round(400 * g.tpl.mine.lv * scale(g) * 0.1);
export function mineReady(g: Game, now = Date.now()): number {
  const h = Math.min(8, Math.max(0, (now - g.tpl.mine.t) / 3600000));
  return Math.floor(h * 60 * mineRate(g) / 10);
}
export function mineCollect(g: Game): string {
  const n = mineReady(g);
  if (n < 1) return 'A mina ainda não produziu nada.';
  g.coins += n; g.tpl.mine.t = Date.now(); return 'Você coletou ' + fmt(n) + ' moedas da mina!';
}
export const mineCost = (g: Game) => 30000 * g.tpl.mine.lv * g.tpl.mine.lv;
export function mineUp(g: Game): string {
  if (g.tpl.mine.lv >= MINE_MAX) return 'Mina no nível máximo!';
  const c = mineCost(g);
  if (g.coins < c) return 'Moedas insuficientes.';
  mineCollect(g); g.coins -= c; g.tpl.mine.lv++; return 'Mina melhorada para o nível ' + g.tpl.mine.lv + '!';
}


// ---------- Papai Noel de verdade: abraço diário com voz ----------
export function santaHug(g: Game): { msg: string; streak: number } {
  const d = dayKey();
  if (g.santa.hug === d) return { msg: 'Você já recebeu o abraço do Papai Noel hoje. Volte amanhã!', streak: g.santa.streak };
  const y = dayKey(-1);
  g.santa.streak = g.santa.hug === y ? g.santa.streak + 1 : 1;
  g.santa.hug = d;
  const bonus = Math.min(7, g.santa.streak);
  const r = { coins: 8000 * bonus, sc: true, gems: Math.min(10, 1 + Math.floor(bonus / 2)) };
  return { msg: 'Ho ho ho! ' + grant(g, r) + ' (sequência: ' + g.santa.streak + ' dias)', streak: g.santa.streak };
}
