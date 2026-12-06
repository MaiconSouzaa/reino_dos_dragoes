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
};
const cache: Record<string, any> = {};
let muted = false;
let music: any = null;
let wantMusic = false;
export const setMuted = (m: boolean) => {
  muted = m;
  try { if (music) { if (m) music.pause(); else if (wantMusic) music.play(); } } catch (e) {}
};

// Música de fundo (tema épico de dragões) em repetição
export function startMusic() {
  wantMusic = true;
  if (muted) return;
  try {
    if (!music) {
      music = createAudioPlayer(require('../assets/music/tema.wav'));
      music.loop = true;
      music.volume = 0.35;
    }
    music.play();
  } catch (e) {}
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
