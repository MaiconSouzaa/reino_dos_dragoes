import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useCtx } from '../ctx';
import { RANK_PRIZE, claimRank, ranking, score } from '../game';
import { Btn, C, H, Mute, Panel } from '../ui';
import { Pet } from '../Art';
import { play } from '../sfx';

const FACES = ['raposa', 'lobo', 'coruja', 'urso'];

export default function Rank() {
  const { g, run, toast } = useCtx();
  const list = ranking(g);
  const pos = list.findIndex((x) => x.me);
  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <Panel>
        <H>Ranking do reino</H>
        <Mute>Você contra os rivais do reino, que são personagens do jogo e não jogadores reais. Pontos vêm de vilas, dragões, cartas e ataques. Reinicia toda segunda-feira.</Mute>
        <Text style={st.me}>Seu lugar: {pos + 1}º · {score(g)} pontos</Text>
      </Panel>
      <Panel>
        {list.map((x, i) => (
          <View key={x.n} style={[st.row, x.me && st.mine]}>
            <Text style={[st.pos, i < 3 && { color: C.gold }]}>{i + 1}º</Text>
            <Pet id={FACES[i % FACES.length]} size={34} />
            <Text style={{ flex: 1, color: x.me ? C.gold : C.ink, fontWeight: '800' }}>{x.n}</Text>
            <Text style={{ color: C.mute, fontWeight: '800' }}>{x.s}</Text>
          </View>
        ))}
      </Panel>
      <Panel>
        <H>Prêmio da semana</H>
        <Mute>1º lugar: {RANK_PRIZE[0]} gemas · 2º: {RANK_PRIZE[1]} · 3º: {RANK_PRIZE[2]}</Mute>
        <Btn label={g.rankWk && pos <= 2 ? 'Pegar prêmio' : 'Pegar prêmio (top 3)'} kind="teal" disabled={pos > 2}
          onPress={() => { const m = run((x) => claimRank(x)); toast(m); if (m.startsWith('Top')) play('coin'); }} />
      </Panel>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  me: { color: C.gold, fontSize: 16, fontWeight: '900' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 4, paddingHorizontal: 6, borderRadius: 10 },
  mine: { backgroundColor: C.panel2 },
  pos: { width: 30, color: C.mute, fontWeight: '900' },
});
