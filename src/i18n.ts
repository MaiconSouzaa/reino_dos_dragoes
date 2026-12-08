// Tradução parcial (títulos, botões e abas). Textos longos de explicação continuam em português.
import { LONG } from './i18n_long';
let lang = 'pt';
export const setLang = (l: string) => { lang = l || 'pt'; };
export const getLang = () => lang;
const T: [string, string, string][] = [
  ['Giro', 'Spin', 'Giro'], ['Vila', 'Village', 'Aldea'], ['Dragões', 'Dragons', 'Dragones'], ['Bichos', 'Pets', 'Mascotas'], ['Torre', 'Tower', 'Torre'],
  ['Cartas', 'Cards', 'Cartas'], ['Loja', 'Shop', 'Tienda'], ['Ranking', 'Ranking', 'Ranking'], ['Missões', 'Quests', 'Misiones'], ['Arena', 'Arena', 'Arena'],
  ['Natal', 'Christmas', 'Navidad'], ['Aventura', 'Adventure', 'Aventura'], ['Mapa', 'Map', 'Mapa'], ['Caverna', 'Cave', 'Cueva'], ['Passe', 'Pass', 'Pase'],
  ['Dados', 'Dice', 'Dados'], ['Chefe', 'Boss', 'Jefe'], ['Jogos', 'Games', 'Juegos'], ['Ninho', 'Nest', 'Nido'], ['Campanha', 'Campaign', 'Campaña'],
  ['Masmorra', 'Dungeon', 'Mazmorra'], ['Cidade', 'City', 'Ciudad'], ['Evento', 'Event', 'Evento'],
  ['ABRIR', 'OPEN', 'ABRIR'], ['ATACAR!', 'ATTACK!', '¡ATACAR!'], ['Abrir cofre', 'Open vault', 'Abrir cofre'], ['Acelerar', 'Speed up', 'Acelerar'],
  ['Ajustes', 'Settings', 'Ajustes'], ['Alimentar', 'Feed', 'Alimentar'], ['Amigos', 'Friends', 'Amigos'], ['Andares', 'Floors', 'Pisos'], ['Ataque', 'Attack', 'Ataque'],
  ['Arena de Dragões', 'Dragon Arena', 'Arena de Dragones'], ['Baús de cartas', 'Card chests', 'Cofres de cartas'], ['Baús do reino', 'Kingdom chests', 'Cofres del reino'],
  ['Comprar baús', 'Buy chests', 'Comprar cofres'], ['Berçário de híbridos', 'Hybrid nursery', 'Criadero de híbridos'], ['Bichos de estimação', 'Pets', 'Mascotas'],
  ['Bônus de login', 'Login bonus', 'Bono de inicio'], ['Calendário de eventos', 'Event calendar', 'Calendario de eventos'], ['Campanha dos Reinos', 'Realms Campaign', 'Campaña de los Reinos'],
  ['Casas do tabuleiro', 'Board tiles', 'Casillas del tablero'], ['Cassino: Maior ou Menor', 'Casino: Higher or Lower', 'Casino: Mayor o Menor'], ['Cavar!', 'Dig!', '¡Cavar!'],
  ['Chocar', 'Hatch', 'Eclosionar'], ['Chocar o ovo!', 'Hatch the egg!', '¡Eclosionar el huevo!'], ['Cidade dos Dragões', 'Dragon City', 'Ciudad de Dragones'],
  ['Cofre do Dragão', 'Dragon Vault', 'Cofre del Dragón'], ['Coletar', 'Collect', 'Recoger'], ['Colher', 'Harvest', 'Cosechar'], ['Como jogar', 'How to play', 'Cómo jugar'],
  ['Comprar', 'Buy', 'Comprar'], ['Conquistas', 'Achievements', 'Logros'], ['Cruzar dragões', 'Breed dragons', 'Cruzar dragones'], ['Descer na caverna', 'Enter the cave', 'Entrar en la cueva'],
  ['Dobro ou Nada', 'Double or Nothing', 'Doble o Nada'], ['Entendi', 'Got it', 'Entendido'], ['Entrar', 'Enter', 'Entrar'], ['Escolha seu dragão', 'Choose your dragon', 'Elige tu dragón'],
  ['Escolha um bônus', 'Choose a bonus', 'Elige un bono'], ['Expedições', 'Expeditions', 'Expediciones'], ['Fechar', 'Close', 'Cerrar'], ['Incubadoras', 'Incubators', 'Incubadoras'],
  ['Invasão na sua vila!', 'Raid on your village!', '¡Invasión en tu aldea!'], ['Jardim dos Dragões', 'Dragon Garden', 'Jardín de Dragones'], ['Lançar isca', 'Cast bait', 'Lanzar cebo'],
  ['LIBERTAR O DRAGÃO', 'FREE THE DRAGON', 'LIBERAR AL DRAGÓN'], ['Loja do reino', 'Kingdom shop', 'Tienda del reino'], ['Lutar!', 'Fight!', '¡Luchar!'], ['Lutar', 'Fight', 'Luchar'],
  ['Mapa dos Dados', 'Dice Map', 'Mapa de Dados'], ['Masmorra sem fim', 'Endless Dungeon', 'Mazmorra sin fin'], ['Memória dos Ovos', 'Egg Memory', 'Memoria de Huevos'],
  ['Mercado de trocas', 'Trade market', 'Mercado de trueques'], ['Mina do reino', 'Kingdom mine', 'Mina del reino'], ['Missões de skin', 'Skin quests', 'Misiones de skin'],
  ['Missões do dia', 'Daily quests', 'Misiones del día'], ['Mochila', 'Backpack', 'Mochila'], ['Ninho do Dragão', 'Dragon Nest', 'Nido del Dragón'], ['Nenhum evento agora', 'No event right now', 'Ningún evento ahora'],
  ['Papai Noel Sombrio', 'Dark Santa', 'Papá Noel Oscuro'], ['Passe da Temporada', 'Season Pass', 'Pase de Temporada'], ['Patrulha dos dragões', 'Dragon patrol', 'Patrulla de dragones'],
  ['Pegar tesouro', 'Get treasure', 'Obtener tesoro'], ['Pegar tudo', 'Take all', 'Tomar todo'], ['Pegar', 'Claim', 'Reclamar'], ['Pesca do Reino', 'Kingdom Fishing', 'Pesca del Reino'],
  ['PUXAR!', 'PULL!', '¡TIRAR!'], ['Puxar', 'Pull', 'Tirar'], ['Pular', 'Skip', 'Saltar'], ['Quiz do Reino', 'Kingdom Quiz', 'Quiz del Reino'], ['Raspadinha Mágica', 'Magic Scratch Card', 'Rasca Mágico'],
  ['Redistribuir pontos', 'Reset points', 'Redistribuir puntos'], ['Relíquias dos dragões', 'Dragon relics', 'Reliquias de dragones'], ['Resgate de dragões', 'Dragon rescue', 'Rescate de dragones'],
  ['Revelar tudo', 'Reveal all', 'Revelar todo'], ['Roleta da sorte', 'Lucky wheel', 'Ruleta de la suerte'], ['Salvar', 'Save', 'Guardar'], ['Skins dos dragões', 'Dragon skins', 'Skins de dragones'],
  ['Talentos dos dragões', 'Dragon talents', 'Talentos de dragones'], ['Torneio semanal', 'Weekly tournament', 'Torneo semanal'], ['Torre dos Chefes', 'Boss Tower', 'Torre de Jefes'],
  ['Usar', 'Use', 'Usar'], ['Voar!', 'Fly!', '¡Volar!'], ['Voo do Dragão', 'Dragon Flight', 'Vuelo del Dragón'], ['Maior', 'Higher', 'Mayor'], ['Menor', 'Lower', 'Menor'],
  ['Jogar', 'Play', 'Jugar'], ['Reino', 'Kingdom', 'Reino'], ['Desafios diários', 'Daily challenges', 'Desafíos diarios'], ['Saga do Dragão Sombrio', 'Dark Dragon Saga', 'Saga del Dragón Oscuro'], ['Chefe Mundial', 'World Boss', 'Jefe Mundial'],
  ['Moedas', 'Coins', 'Monedas'], ['Energia', 'Energy', 'Energía'], ['Gemas', 'Gems', 'Gemas'], ['Escudo', 'Shield', 'Escudo'], ['Sim', 'Yes', 'Sí'], ['Não', 'No', 'No'],
  ['Melhorar', 'Upgrade', 'Mejorar'], ['Construir', 'Build', 'Construir'], ['Repetir', 'Retry', 'Repetir'], ['Jogar grátis', 'Play free', 'Jugar gratis'], ['Brincar', 'Play', 'Jugar'],
  ['Sair e pegar prêmios', 'Leave and take rewards', 'Salir y tomar premios'], ['Desistir', 'Give up', 'Rendirse'], ['Em uso', 'In use', 'En uso'], ['Sua', 'Yours', 'Tuya'],
  ['Eventos relâmpago', 'Flash events', 'Eventos relámpago'], ['Prêmios por dano', 'Damage rewards', 'Premios por daño'], ['Loja de hoje', 'Today\'s shop', 'Tienda de hoy'],
];
const nz = (x: string) => x.split(/\s+/).join(' ').trim();
const LN: Record<string, [string, string]> = {};
Object.keys(LONG).forEach((k) => { LN[nz(k)] = LONG[k]; });
const DICT: Record<string, [string, string]> = {};
T.forEach(([pt, en, es]) => { DICT[pt] = [en, es]; });
export function tr(s: string): string {
  if (lang === 'pt' || !s) return s;
  const full = LN[nz(s)];
  if (full) return full[lang === 'en' ? 0 : 1];
  const m = s.match(/^([^A-Za-zÀ-ÿ]*)(.*?)([^A-Za-zÀ-ÿ.!?]*)$/);
  if (!m || !m[2]) return s;
  const e = DICT[m[2]];
  return e ? m[1] + e[lang === 'en' ? 0 : 1] + m[3] : s;
}
