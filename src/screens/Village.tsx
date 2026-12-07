import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useCtx } from '../ctx';
import { BN, WORLDS, wIdx, cost, era, fmt, upgrade, world } from '../game';
import { Bar, Btn, C, H, Mute, Panel } from '../ui';
import VillageScene from '../Art';
import { play } from '../sfx';
import { Weather, weatherNow } from '../fx';

export default function Village() {
  const { g, run, toast, openModal } = useCtx();
  const w = world(g);
  const total = g.b.reduce((a, b) => a + b, 0);

  const up = (i: number) => {
    const msg = run((x) => upgrade(x, i));
    if (!msg) return;
    play('level');
    if (msg.startsWith('Vila completa')) openModal({ type: 'info', title: 'Nova vila!', body: msg });
    else toast(msg);
  };

  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <View style={{ gap: 6 }}>
        <Text style={st.bt}>{w.n}</Text>
        <Mute>Era {era(g)} · melhore as 5 construções para avançar ({total}/25)</Mute>
      </View>
      <View style={st.prog}>
        <Text style={st.progT}>🔨</Text>
        <View style={{ flex: 1 }}><Bar v={total} max={25} color="#4cc24a" /></View>
        <Text style={st.progN}>{total}/25</Text>
        <Text style={st.progT}>🎁</Text>
      </View>
      <View>
        <VillageScene height={330} world={wIdx(g.lvl)} levels={g.b}
        labels={g.b.map((l, i) => ({ price: fmt(cost(g, i)), stars: l, ok: l < 5 && g.coins >= cost(g, i), maxed: l >= 5 }))}
        onPick={(i) => g.b[i] < 5 && g.coins >= cost(g, i) ? up(i) : toast(g.b[i] >= 5 ? 'Já está no máximo!' : 'Moedas insuficientes.')} />
        <Weather height={330} />
      </View>
      <Mute>{weatherNow().label}</Mute>
      <Mute>Toque em um prédio para melhorar. O canteiro de obras vira casa, e depois ganha bandeira e brilho dourado.</Mute>
      {BN.map((n, i) => (
        <Panel key={n} style={st.item}>
          <View style={{ flex: 1, gap: 6 }}>
            <H>{n}</H>
            <Bar v={g.b[i]} max={5} color={C.gold} />
            <Mute>{g.b[i] === 0 ? 'Em obras' : `Nível ${g.b[i]}/5`}</Mute>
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
  bt: { color: C.ink, fontSize: 22, fontWeight: '800' },
  prog: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: C.panel, borderRadius: 14, padding: 8, borderWidth: 1, borderColor: C.line },
  progT: { fontSize: 22 },
  progN: { color: C.ink, fontWeight: '800' },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12 },
});
