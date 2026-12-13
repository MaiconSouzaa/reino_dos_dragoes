import React from 'react';
import { Linking, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { useCtx } from '../ctx';
import { ACH, DAILY, MARCOS, STORY, claimMarco, claimStory, STREAK, claimAch, claimMission, claimStreak, clock, daily, spinWheel, streakInfo, wheelReady } from '../game';
import { play } from '../sfx';
import { getVoiceMuted, setVoiceMuted } from '../voice';
import Desafios from './Desafios';
import { Bar, Btn, C, H, Mute, Panel } from '../ui';

export default function Daily() {
  const { g, run, toast, openModal } = useCtx();
  const si = streakInfo(g);
  const d = g.daily.date ? g.daily : { p: {}, c: {} };
  const wait = g.wheelT - Date.now();

  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <Desafios />
      <Panel>
        <H>Bônus de login</H>
        <Mute>Entre todo dia para não perder a sequência. No dia 7 vem o ovo de dragão.</Mute>
        <View style={st.days}>
          {STREAK.map((x, i) => {
            const got = si.claimed ? i <= si.idx : i < si.idx;
            const now = !si.claimed && i === si.idx;
            return (
              <View key={i} style={[st.day, now && { borderColor: C.gold }, got && { backgroundColor: C.teal + '33' }]}>
                <Text style={st.dn}>{i + 1}</Text>
                <Text style={st.dt}>{got ? '✔' : x.t}</Text>
              </View>
            );
          })}
        </View>
        <Btn label={si.claimed ? 'Volte amanhã' : 'Resgatar bônus de hoje'} disabled={si.claimed} onPress={() => { toast(run((x) => claimStreak(x))); play('coin'); }} />
      </Panel>

      <Panel>
        <H>Roleta da sorte</H>
        <Mute>Um giro grátis a cada 8 horas.</Mute>
        <Btn label={wheelReady(g) ? 'Girar a roleta' : `Disponível em ${clock(wait)}`} kind="teal" disabled={!wheelReady(g)} onPress={() => { toast(run((x) => spinWheel(x))); play('coin'); }} />
      </Panel>

      <Panel>
        <H>Missões do dia</H>
        {DAILY.map((m) => {
          const p = Math.min(d.p[m.id] || 0, m.n);
          const ok = p >= m.n;
          const claimed = !!d.c[m.id];
          return (
            <View key={m.id} style={st.m}>
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={{ color: C.ink, fontWeight: '800' }}>{m.t}</Text>
                <Bar v={p} max={m.n} color={C.gold} />
                <Mute>{p}/{m.n}</Mute>
              </View>
              <Btn label={claimed ? 'Feito' : 'Pegar'} kind="teal" disabled={!ok || claimed} style={{ paddingHorizontal: 14 }}
                onPress={() => { toast(run((x) => claimMission(x, m.id))); play('coin'); }} />
            </View>
          );
        })}
        <Mute>As missões renovam todo dia à meia-noite.</Mute>
      </Panel>

      <Panel style={{ borderColor: '#c9b8ff' }}>
        <H>📖 História do Reino ({Math.min(g.story, STORY.length)}/{STORY.length})</H>
        {g.story < STORY.length ? (
          <>
            <Mute>Próximo capítulo: {STORY[g.story].t}. {g.lvl >= g.story ? 'Pronto para ler!' : `Conclua ${g.story - g.lvl} vila(s) para liberar.`}</Mute>
            <Btn label={g.lvl >= g.story ? 'Ler capítulo e pegar prêmio' : '🔒 Bloqueado'} kind="teal" disabled={g.lvl < g.story}
              onPress={() => { const r = run((x) => claimStory(x)); if (r) { play('jackpot'); openModal({ type: 'info', title: r.t, body: r.x + '\n\nPrêmio: ' + r.r }); } }} />
          </>
        ) : <Mute>Você leu toda a história por enquanto. Novos capítulos virão!</Mute>}
        {STORY.slice(0, g.story).map((c, i) => <Mute key={i}>📜 {i + 1}. {c.t}</Mute>)}
      </Panel>

      <Panel>
        <H>Marcos de giros ({g.spins})</H>
        {MARCOS.map((m, i) => {
          const got = g.mile.includes(i), ok = g.spins >= m.n;
          return (
            <View key={i} style={st.m}>
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={{ color: got ? C.mute : C.ink, fontWeight: '800' }}>{m.t}</Text>
                <Bar v={Math.min(g.spins, m.n)} max={m.n} color={C.gold} />
              </View>
              <Btn label={got ? 'Feito' : 'Pegar'} kind="teal" disabled={!ok || got} style={{ paddingHorizontal: 14 }}
                onPress={() => { toast(run((x) => claimMarco(x, i))); play('coin'); }} />
            </View>
          );
        })}
      </Panel>

      <Panel>
        <H>Conquistas</H>
        {ACH.map((a) => {
          const v = Math.min(a.f(g), a.n); const got = g.ach.includes(a.id); const ok = v >= a.n;
          return (
            <View key={a.id} style={st.m}>
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={{ color: got ? C.mute : C.ink, fontWeight: '800' }}>{a.t}</Text>
                <Bar v={v} max={a.n} color={C.teal} />
                <Mute>{v}/{a.n} · prêmio: {a.gems} gemas</Mute>
              </View>
              <Btn label={got ? 'Feito' : 'Pegar'} kind="teal" disabled={!ok || got} style={{ paddingHorizontal: 14 }}
                onPress={() => { toast(run((x) => claimAch(x, a.id))); play('coin'); }} />
            </View>
          );
        })}
      </Panel>

      <Panel>
        <H>Como jogar</H>
        <Mute>1. Toque em GIRAR. Cada giro gasta energia, que volta sozinha com o tempo.</Mute>
        <Mute>2. Três espadas deixam você atacar uma vila. Três martelos abrem um saque de tesouro.</Mute>
        <Mute>3. Use as moedas na aba Vila para melhorar as 5 construções e abrir um mundo novo.</Mute>
        <Mute>4. Junte fragmentos de ovo, vença ataques e forje a chave para libertar os dragões.</Mute>
        <Mute>5. Escudos protegem sua vila de invasões. Você ganha 1 escudo a cada 3 horas, e o limite sobe a cada 2 vilas concluídas (até 10). Se perder moedas, a vingança paga o dobro.</Mute>
        <Mute>6. O botão AUTO gira sozinho até a energia acabar ou algo importante acontecer.</Mute>
        <Mute>• Mapa, Caverna e Aventura: explore, ache ovos de dragão, abra baús e mande expedições. Tudo isso sem gastar energia.</Mute>
        <Mute>• Natal: enfrente o Papai Noel Sombrio e explore o mapa dele com super bônus. A aposta pode ir até x250.</Mute>
        <Mute>7. Volte todo dia: bônus de login, missões, roleta, baú e a Torre dos Chefes renovam.</Mute>
      </Panel>

      <Panel>
        <H>Ajustes</H>
        <Btn label={g.mute ? 'Som desligado (tocar para ligar)' : 'Som ligado (tocar para desligar)'} kind="ghost"
          onPress={() => run((x) => { x.mute = !x.mute; })} />
        <Btn label={g.xmas ? '🎄 Tema de Natal ligado (tocar para desligar)' : '🎄 Tema de Natal desligado (tocar para ligar)'} kind="ghost"
          onPress={() => run((x) => { x.xmas = !x.xmas; })} />
        <Btn label={g.real ? '🎥 Modo realista ligado (luz do horário, vinheta e sombras)' : '🎥 Modo realista desligado (tocar para ligar)'} kind="ghost"
          onPress={() => run((x) => { x.real = !x.real; })} />
        <Btn label={'🌐 Idioma: ' + ({ pt: 'Português', en: 'English (parcial)', es: 'Español (parcial)' } as Record<string, string>)[g.lang]} kind="ghost"
          onPress={() => run((x) => { x.lang = x.lang === 'pt' ? 'en' : x.lang === 'en' ? 'es' : 'pt'; })} />
        <Btn label={g.light ? '🪶 Modo leve ligado (sem neve, clima e dragões voando)' : '🪶 Modo leve desligado (toque para ligar em celular fraco)'} kind="ghost"
          onPress={() => run((x) => { x.light = !x.light; })} />
        <Btn label={getVoiceMuted() ? '🔇 Voz do Papai Noel desligada (tocar para ligar)' : '🗣️ Voz do Papai Noel ligada (tocar para desligar)'} kind="ghost"
          onPress={() => { setVoiceMuted(!getVoiceMuted()); play('level'); }} />
        {Platform.OS === 'web' && (
          <Btn label="Baixar o app para Android" kind="teal"
            onPress={() => Linking.openURL('https://github.com/MaiconSouzaa/reino_dos_dragoes/releases/latest').catch(() => {})} />
        )}
        <Mute>Os avisos de energia, roleta e baú chegam mesmo com o jogo fechado, se você permitiu as notificações do celular.</Mute>
      </Panel>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  days: { flexDirection: 'row', gap: 4 },
  day: { flex: 1, backgroundColor: C.panel2, borderRadius: 10, paddingVertical: 8, alignItems: 'center', borderWidth: 1, borderColor: 'transparent', gap: 2 },
  dn: { color: C.gold, fontWeight: '800', fontSize: 14 },
  dt: { color: C.mute, fontSize: 8, textAlign: 'center' },
  m: { flexDirection: 'row', alignItems: 'center', gap: 12 },
});
