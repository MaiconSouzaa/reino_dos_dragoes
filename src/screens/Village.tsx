import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useCtx } from '../ctx';
import { BN, cost, era, fmt, upgrade, world } from '../game';
import { Bar, Btn, C, H, Mute, Panel } from '../ui';

export default function Village() {
  const { g, run, toast, openModal } = useCtx();
  const w = world(g);
  const total = g.b.reduce((a, b) => a + b, 0);

  const up = (i: number) => {
    const msg = run((x) => upgrade(x, i));
    if (!msg) return;
    if (msg.startsWith('Vila completa')) openModal({ type: 'info', title: 'Nova vila!', body: msg });
    else toast(msg);
  };

  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <View style={[st.banner, { backgroundColor: w.c }]}>
        <Text style={st.bt}>{w.n}</Text>
        <Text style={st.bs}>Era {era(g)} · melhore as 5 construções para avançar</Text>
        <Bar v={total} max={25} color="#fff" />
      </View>
      {BN.map((n, i) => (
        <Panel key={n} style={st.item}>
          <Text style={{ fontSize: 40 }}>{w.e[i]}</Text>
          <View style={{ flex: 1, gap: 6 }}>
            <H>{n}</H>
            <Bar v={g.b[i]} max={5} color={C.gold} />
            <Mute>Nível {g.b[i]}/5</Mute>
          </View>
          {g.b[i] >= 5 ? (
            <Text style={{ color: C.teal, fontWeight: '800' }}>Máximo</Text>
          ) : (
            <Btn label={`🪙 ${fmt(cost(g, i))}`} disabled={g.coins < cost(g, i)} onPress={() => up(i)} style={{ paddingHorizontal: 12 }} />
          )}
        </Panel>
      ))}
    </ScrollView>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  banner: { borderRadius: 16, padding: 14, gap: 8 },
  bt: { color: '#fff', fontSize: 22, fontWeight: '800' },
  bs: { color: '#ffffffcc', fontSize: 13 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12 },
});
