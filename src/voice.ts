import * as Speech from 'expo-speech';

// Fala do Papai Noel (e outras vozes do jogo), em português do Brasil.
// Se o aparelho não tiver um motor de fala instalado, a chamada simplesmente não faz nada.
let muted = false;
export const setVoiceMuted = (v: boolean) => { muted = v; if (v) { try { Speech.stop(); } catch (e) {} } };
export const getVoiceMuted = () => muted;

export function speak(text: string, opts?: { pitch?: number; rate?: number }) {
  if (muted) return;
  try {
    Speech.stop();
    Speech.speak(text, { language: 'pt-BR', pitch: opts?.pitch ?? 0.82, rate: opts?.rate ?? 0.92 });
  } catch (e) {}
}

const HOHOHO = [
  'Ho ho ho! Feliz Natal!',
  'Ho ho ho! Feliz Natal, meu amigo!',
  'Ho ho ho! Você foi um bom jogador este ano!',
  'Ho ho ho! Continue colecionando dragões!',
];
export const speakSanta = () => speak(HOHOHO[Math.floor(Math.random() * HOHOHO.length)]);
export const speakSantaWin = () => speak('Ho ho ho! Você me derrotou desta vez! Feliz Natal!', { pitch: 0.7 });
