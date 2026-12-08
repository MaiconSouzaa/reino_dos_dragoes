import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useCtx } from '../ctx';
import { DRAGONS, TAL, TAL_MAX, TITLES, clock, dragonCol, nestCollect, nestFeed, nestLvl, nestMood, nestPlay, nestYield, setTitle, talPoints, talReset, talUp, titleName } from '../game';
import { Bar, Btn, C, H, Mute, Panel } from '../ui';
import { DragonFull } from '../Art';
import { play } from '../sfx';

// Ninho dos dragões (cuidar, brincar, coletar presentes) + talentos + títulos
export default function Ninho() {
  const { g, now, run, toast } = useCtx();
  const mine = g.dragons.map((id) => DRAGONS.find((d) => d.id === id)!).filter(Boolean);
  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <Panel style={{ borderColor: '#ffb347' }}>
        <H>🥚 Ninho do Dragão</H>
        <Mute>Alimente (1 petisco ou moedas) e brinque (a cada 20 min) para manter o humor alto. Dragão feliz deixa presentes de moedas e essência, e cada cuidado aumenta o nível do ninho (+2% de poder na Arena por nível).</Mute>
        {mine.length === 0 && <Mute>Liberte um dragão na aba Dragões para ele morar aqui.</Mute>}
        {mine.map((d) => {
          const mood = nestMood(g, d.id, now), y = nestYield(g, d.id, now), lv = nestLvl(g, d.id);
          const left = g.nest[d.id] ? 20 * 60000 - (now - g.nest[d.id].p) : 0;
          return (
            <View key={d.id} style={st.card}>
              <DragonFull size={64} color={dragonCol(g, d.id, d.col)} />
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={st.nm}>{d.n} · ninho nv {lv}</Text>
                <Bar v={mood} max={100} color={mood > 60 ? '#4ad06a' : mood > 35 ? '#ffd23a' : '#e5483b'} />
                <Mute>{mood > 60 ? '😊 Feliz' : mood > 35 ? '😐 Com fome ou entediado' : '😢 Triste (não deixa presentes)'} · presentes prontos: {y}</Mute>
                <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
                  <Btn label="🍖 Alimentar" kind="ghost" style={st.b} onPress={() => { toast(run((x) => nestFeed(x, d.id))); play('coin'); }} />
                  <Btn label={left > 0 ? `🎾 ${clock(left)}` : '🎾 Brincar'} kind="ghost" disabled={left > 0} style={st.b} onPress={() => { toast(run((x) => nestPlay(x, d.id))); play('level'); }} />
                  <Btn label="🎁 Coletar" kind="teal" disabled={y < 1} style={st.b} onPress={() => { const m = run((x) => nestCollect(x, d.id)); if (m) { play('jackpot'); toast(m); } }} />
                </View>
              </View>
            </View>
          );
        })}
      </Panel>

      <Panel>
        <H>🌳 Talentos dos dragões</H>
        <Mute>Pontos disponíveis: {talPoints(g)} (ganhe libertando e evoluindo dragões, achando dragões nas cavernas e subindo a vila).</Mute>
        {TAL.map((t) => {
          const l = g.tal[t.id] || 0;
          return (
            <View key={t.id} style={st.row}>
              <Text style={{ fontSize: 28 }}>{t.e}</Text>
              <View style={{ flex: 1 }}><Text style={st.nm}>{t.n} · {l}/{TAL_MAX}</Text><Mute>{t.d}</Mute></View>
              <Btn label="+" kind="teal" disabled={l >= TAL_MAX || talPoints(g) < 1} style={{ paddingHorizontal: 16, paddingVertical: 8 }} onPress={() => { toast(run((x) => talUp(x, t.id))); play('level'); }} />
            </View>
          );
        })}
        <Btn label="Redistribuir pontos · 💎 10" kind="ghost" disabled={g.gems < 10} onPress={() => { if (run((x) => talReset(x))) toast('Pontos devolvidos!'); }} />
      </Panel>

      <Panel>
        <H>🏷️ Títulos (atual: {titleName(g)})</H>
        <Mute>Desbloqueie jogando e escolha um para aparecer no ranking.</Mute>
        {TITLES.map((t) => {
          const ok = t.ok(g);
          return (
            <View key={t.id} style={st.row}>
              <View style={{ flex: 1, opacity: ok ? 1 : 0.5 }}><Text style={st.nm}>{ok ? '✅' : '🔒'} {t.n}</Text><Mute>{t.d}</Mute></View>
              <Btn label={g.title === t.id ? 'Em uso' : 'Usar'} kind="ghost" disabled={!ok || g.title === t.id} style={{ paddingHorizontal: 12, paddingVertical: 6 }} onPress={() => run((x) => { setTitle(x, t.id); return true; })} />
            </View>
          );
        })}
      </Panel>
    </ScrollView>
  );
}
const st = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  card: { flexDirection: 'row', gap: 10, alignItems: 'center', backgroundColor: C.panel2, borderRadius: 12, padding: 10 },
  nm: { color: C.ink, fontWeight: '800' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  b: { paddingHorizontal: 8, paddingVertical: 6 },
});
