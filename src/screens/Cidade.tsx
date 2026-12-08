import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { useCtx } from '../ctx';
import { CITY, CITY_MAX, cityCost, cityUp, fmt } from '../game';
import { Btn, C, H, Mute, Panel } from '../ui';
import { play } from '../sfx';

// Cidade dos Dragões: construções com bônus permanentes
export default function Cidade() {
  const { g, run, toast } = useCtx();
  const total = CITY.reduce((a, c) => a + (g.city[c.id] || 0), 0);
  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <Panel style={{ borderColor: '#ffb347' }}>
        <H>🏙️ Cidade dos Dragões</H>
        <Mute>Construa e melhore estruturas com moedas e essência. Os bônus são permanentes e valem em todo o jogo. Níveis somados: {total}/{CITY.length * CITY_MAX}</Mute>
        <View style={st.skyline}>
          {CITY.map((c) => (
            <View key={c.id} style={{ alignItems: 'center', opacity: (g.city[c.id] || 0) > 0 ? 1 : 0.3 }}>
              <Text style={{ fontSize: 22 + (g.city[c.id] || 0) * 4 }}>{c.e}</Text>
            </View>
          ))}
        </View>
      </Panel>
      {CITY.map((c) => {
        const l = g.city[c.id] || 0, cost = cityCost(g, l);
        return (
          <Panel key={c.id}>
            <View style={st.row}>
              <Text style={{ fontSize: 36 }}>{c.e}</Text>
              <View style={{ flex: 1 }}>
                <H>{c.n} · nível {l}/{CITY_MAX}</H>
                <Mute>{c.d}</Mute>
                {l < CITY_MAX && <Mute>🪙 {fmt(cost.coins)} · 🔮 {cost.ess}</Mute>}
              </View>
              <Btn label={l >= CITY_MAX ? 'MÁX' : l ? 'Melhorar' : 'Construir'} disabled={l >= CITY_MAX || g.coins < cost.coins || g.ess < cost.ess} style={{ paddingHorizontal: 12 }}
                onPress={() => { toast(run((x) => cityUp(x, c.id))); play('level'); }} />
            </View>
          </Panel>
        );
      })}
    </ScrollView>
  );
}
const st = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  skyline: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'flex-end', backgroundColor: '#1a1030', borderRadius: 12, padding: 10, minHeight: 60 },
});
