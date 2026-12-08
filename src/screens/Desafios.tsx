import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { useCtx } from '../ctx';
import { dmAll, dmClaim, dmState, dmToday } from '../game';
import { Bar, Btn, C, H, Mute, Panel } from '../ui';
import { play } from '../sfx';

// Desafios diários: 5 por dia; completar todos dá bônus de sequência
export default function Desafios() {
  const { g, run, toast, openModal } = useCtx();
  const d = dmState(g), list = dmToday();
  const allDone = d.c.length >= 5;
  return (
    <Panel style={{ borderColor: '#4ad06a' }}>
      <H>✅ Desafios diários · sequência: {d.streak} dia(s)</H>
      <Mute>Faça os 5 desafios do dia e ganhe um bônus que cresce a cada dia seguido (até 7 dias).</Mute>
      {list.map((q) => {
        const p = Math.min(d.p[q.id] || 0, q.n), done = d.c.includes(q.id);
        return (
          <View key={q.id} style={st.row}>
            <View style={{ flex: 1, gap: 3 }}>
              <Text style={st.nm}>{done ? '✅' : '⬜'} {q.t}</Text>
              <Bar v={p} max={q.n} color="#4ad06a" />
            </View>
            <Btn label={done ? '✔' : 'Pegar'} kind="teal" disabled={done || p < q.n} style={{ paddingHorizontal: 12, paddingVertical: 8 }}
              onPress={() => { const m = run((x) => dmClaim(x, q.id)); if (m) { play('coin'); toast(m); } }} />
          </View>
        );
      })}
      <Btn label={d.all ? '✔ Bônus do dia recebido' : 'Pegar bônus de sequência'} disabled={!allDone || d.all}
        onPress={() => { const m = run((x) => dmAll(x)); if (m) { play('jackpot'); openModal({ type: 'info', title: 'Bônus diário!', body: m }); } }} />
    </Panel>
  );
}
const st = StyleSheet.create({ row: { flexDirection: 'row', alignItems: 'center', gap: 10 }, nm: { color: C.ink, fontWeight: '800' } });
