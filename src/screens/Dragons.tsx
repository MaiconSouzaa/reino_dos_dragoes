import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { useCtx } from '../ctx';
import {
  DRAGONS, dragonCol, canRescue, collectPatrol, currentDragon, fmt, patrolAmount, payKey, rescue,
} from '../game';
import { Bar, Btn, C, H, Mute, Panel } from '../ui';
import { DragonFull } from '../Art';

export default function Dragons() {
  const { g, run, toast, openModal } = useCtx();
  const d = currentDragon(g);
  const pat = patrolAmount(g);

  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <Panel>
        <H>Resgate de dragões</H>
        <Mute>Cada dragão libertado aumenta +10% as moedas que você ganha e sai em patrulha para juntar tesouro para você.</Mute>
      </Panel>

      {d ? (
        <Panel style={{ borderColor: d.col }}>
          <View style={{ alignItems: 'center' }}><DragonFull size={120} color={dragonCol(g, d.id, d.col)} /></View>
          <Text style={[st.name, { color: d.col }]}>Missão: libertar {d.n}</Text>
          <Mute>Dragão de {d.el}, preso na jaula do Cume Sombrio.</Mute>

          <Text style={st.obj}>🥚 Fragmentos de ovo  {Math.min(g.dq.f, d.f)}/{d.f}</Text>
          <Bar v={g.dq.f} max={d.f} color={d.col} />
          <Mute>Saem dos giros com ovos e da roleta.</Mute>

          <Text style={st.obj}>⚔️ Vitórias contra guardiões  {Math.min(g.dq.k, d.k)}/{d.k}</Text>
          <Bar v={g.dq.k} max={d.k} color={d.col} />
          <Mute>Cada ataque que passa pelo escudo do rival conta uma vitória.</Mute>

          <Text style={st.obj}>🗝️ Chave da jaula  {g.dq.paid ? 'pronta' : `🪙 ${fmt(d.c)}`}</Text>
          <Btn label={g.dq.paid ? 'Chave forjada' : 'Forjar a chave'} kind="ghost" disabled={g.dq.paid || g.coins < d.c}
            onPress={() => toast(run((x) => payKey(x)))} />

          <Btn label="LIBERTAR O DRAGÃO" disabled={!canRescue(g)} onPress={() => {
            const msg = run((x) => rescue(x));
            if (msg) openModal({ type: 'info', title: 'Dragão resgatado!', body: msg });
          }} />
        </Panel>
      ) : (
        <Panel><H>Todos os dragões estão livres!</H><Mute>Você salvou todos. Continue juntando patrulhas e cartas raras.</Mute></Panel>
      )}

      <Panel>
        <H>Patrulha dos dragões</H>
        <Mute>{g.dragons.length ? 'Seus dragões juntam até 8 horas de tesouro. Volte para coletar.' : 'Liberte o primeiro dragão para começar a patrulha.'}</Mute>
        <Btn label={`Coletar 🪙 ${fmt(pat)}`} kind="teal" disabled={pat < 1} onPress={() => toast('Patrulha: +' + fmt(run((x) => collectPatrol(x))) + ' moedas')} />
      </Panel>

      <Panel>
        <H>Cova dos dragões</H>
        {DRAGONS.map((x) => {
          const free = g.dragons.includes(x.id);
          return (
            <View key={x.id} style={st.row}>
              <View style={{ opacity: free ? 1 : 0.25 }}><DragonFull size={44} color={dragonCol(g, x.id, x.col)} /></View>
              <View style={{ flex: 1 }}>
                <Text style={{ color: free ? x.col : C.mute, fontWeight: '800', fontSize: 16 }}>{free ? x.n : '???'}</Text>
                <Mute>{free ? `Dragão de ${x.el}` : 'Preso'}</Mute>
              </View>
              <Text style={{ color: free ? C.teal : C.mute, fontWeight: '800' }}>{free ? 'Livre' : '🔒'}</Text>
            </View>
          );
        })}
      </Panel>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  name: { fontSize: 19, fontWeight: '800' },
  obj: { color: C.ink, fontWeight: '800', marginTop: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
});
