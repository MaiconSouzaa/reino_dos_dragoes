import { createAudioPlayer } from 'expo-audio';

// Efeitos sonoros curtos. Qualquer falha é ignorada: o jogo nunca depende do som.
const SRC = {
  spin: require('../assets/sfx/spin.wav'),
  win: require('../assets/sfx/win.wav'),
  jackpot: require('../assets/sfx/jackpot.wav'),
  coin: require('../assets/sfx/coin.wav'),
  hit: require('../assets/sfx/hit.wav'),
  alarm: require('../assets/sfx/alarm.wav'),
  level: require('../assets/sfx/level.wav'),
  roar: require('../assets/sfx/roar.wav'),
};
const cache: Record<string, any> = {};
let muted = false;
let music: any = null;
let wantMusic = false;
let track: 'tema' | 'natal' | 'batalha' = 'tema';
const TRACKS = { tema: () => require('../assets/music/tema.wav'), natal: () => require('../assets/music/natal.wav'), batalha: () => require('../assets/music/batalha.wav') };
export const setMuted = (m: boolean) => {
  muted = m;
  try { if (music) { if (m) music.pause(); else if (wantMusic) music.play(); } } catch (e) {}
};

function load() {
  try {
    if (music) { try { music.pause(); music.remove?.(); } catch (e) {} }
    music = createAudioPlayer(TRACKS[track]());
    music.loop = true;
    music.volume = 0.35;
    if (wantMusic && !muted) music.play();
  } catch (e) {}
}
// Música de fundo em repetição: tema épico de dragões ou Jingle Bells (aba Natal)
export function startMusic() {
  wantMusic = true;
  if (muted) return;
  if (!music) load(); else { try { music.play(); } catch (e) {} }
}
export function setTrack(t: 'tema' | 'natal' | 'batalha') {
  if (t === track) return;
  track = t;
  if (wantMusic) load();
}

export function play(name: keyof typeof SRC) {
  if (muted) return;
  try {
    let p = cache[name];
    if (!p) { p = createAudioPlayer(SRC[name]); cache[name] = p; }
    Promise.resolve(p.seekTo(0)).catch(() => {});
    p.play();
  } catch (e) {}
}
