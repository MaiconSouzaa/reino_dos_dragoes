import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { Game, maxEnergy, REGEN_MS, nextEnergyIn, pb } from './game';

// Avisos locais (sem servidor). Qualquer falha é ignorada: o jogo nunca depende deles.
export async function askPermission() {
  try {
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'Avisos do jogo',
        importance: Notifications.AndroidImportance.DEFAULT,
      });
    }
    const p = await Notifications.getPermissionsAsync();
    if (!p.granted) await Notifications.requestPermissionsAsync();
  } catch (e) {}
}

export async function clearPlan() {
  try { await Notifications.cancelAllScheduledNotificationsAsync(); } catch (e) {}
}

const nextTenAm = () => {
  const d = new Date();
  d.setHours(10, 0, 0, 0);
  if (d.getTime() <= Date.now() + 60000) d.setDate(d.getDate() + 1);
  return d.getTime();
};

// Agenda os avisos para quando o jogador sair do app
export async function plan(g: Game) {
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
    const now = Date.now();
    const items: { at: number; title: string; body: string }[] = [];

    if (g.energy < maxEnergy(g)) {
      const reg = REGEN_MS * (1 - 0.1 * pb(g, 'coruja'));
      items.push({ at: now + nextEnergyIn(g) + (maxEnergy(g) - g.energy - 1) * reg, title: 'Energia cheia!', body: 'Seus giros estão te esperando no Reino dos Dragões.' });
    }
    if (g.wheelT > now) items.push({ at: g.wheelT, title: 'Roleta da sorte pronta', body: 'Gire de graça e ganhe um prêmio.' });
    if (g.chestT > now) items.push({ at: g.chestT, title: 'Baú de cartas aberto', body: 'Pegue suas cartas grátis.' });
    const nb = g.baus.map((b) => b.t).filter((t) => t > now).sort((a, b) => a - b)[0];
    if (nb) items.push({ at: nb, title: 'Seu baú está pronto!', body: 'Abra e ganhe cartas, energia e quem sabe um mascote novo.' });
    const ni = g.cave.inc.filter((e) => e.d && e.t > now).map((e) => e.t).sort((a, b) => a - b)[0];
    if (ni) items.push({ at: ni, title: 'Um ovo vai nascer!', body: 'Seu dragão da caverna está pronto para chocar.' });
    const ne = g.exp.filter((e) => e.k >= 0 && e.t > now).map((e) => e.t).sort((a, b) => a - b)[0];
    if (ne) items.push({ at: ne, title: 'Expedição concluída', body: 'Sua equipe voltou com tesouros.' });
    if (g.dragons.length > 0 && g.pt + 8 * 36e5 > now) items.push({ at: g.pt + 8 * 36e5, title: 'Patrulha dos dragões', body: 'Seus dragões voltaram com o saco de tesouro cheio.' });
    items.push({
      at: nextTenAm(),
      title: 'Bônus do dia esperando',
      body: g.streak > 0 ? `Entre hoje para manter sua sequência de ${g.streak} dia(s)!` : 'Entre e comece sua sequência de bônus.',
    });

    for (const it of items) {
      const seconds = Math.max(60, Math.ceil((it.at - now) / 1000));
      await Notifications.scheduleNotificationAsync({
        content: { title: it.title, body: it.body },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds, channelId: 'default' } as any,
      });
    }
  } catch (e) {}
}
