import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { SvgXml } from 'react-native-svg';
import { useCtx } from '../ctx';
import { BOSSES, dayKey, tower } from '../game';
import { bossSvg } from '../art';
import { Bar, C, H, Mute, Panel } from '../ui';

const REWARDS = ['3 mil moedas', '5 gemas + petiscos', 'moedas + 1 carta', '10 gemas + fragmentos + 2 cartas', '30 gemas + 5 fragmentos + 3 cartas'];

export default function Tower() {
  const { g } = useCtx();
  const t = g.tower.wk ? g.tower : tower(JSON.parse(JSON.stringify(g)));
  const done = t.floor >= BOSSES.length;
  const b = BOSSES[Math.min(t.floor, BOSSES.length - 1)];
  const daysLeft = 7 - ((new Date().getDay() + 6) % 7);

  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <Panel>
        <H>Torre dos Chefes</H>
        <Mute>Evento da semana. Cada ataque vitorioso fere o chefe do andar (1 de dano) e o jackpot de dragões fere 2. Reinicia na segunda-feira, em {daysLeft} dia(s).</Mute>
      </Panel>

      <Panel style={{ alignItems: 'center', borderColor: C.ember }}>
        {done ? (
          <>
            <Text style={{ fontSize: 56 }}>🏆</Text>
            <H>Torre conquistada!</H>
            <Mute>Você derrotou todos os chefes desta semana. Volte na segunda.</Mute>
          </>
        ) : (
          <>
            <Text style={st.floor}>Andar {t.floor + 1} de {BOSSES.length}</Text>
            <SvgXml xml={bossSvg(t.floor)} width={130} height={130} />
            <H>{b.n}</H>
            <View style={{ alignSelf: 'stretch', gap: 4 }}>
              <Bar v={b.hp - t.dmg} max={b.hp} color={C.danger} />
              <Mute style={{ textAlign: 'center' }}>Vida: {b.hp - t.dmg}/{b.hp}</Mute>
            </View>
            <Mute>Prêmio: {REWARDS[t.floor]}</Mute>
          </>
        )}
      </Panel>

      <Panel>
        <H>Andares</H>
        {BOSSES.map((x, i) => {
          const dead = i < t.floor;
          return (
            <View key={x.n} style={st.row}>
              <View style={{ opacity: dead ? 0.35 : 1 }}><SvgXml xml={bossSvg(i)} width={42} height={42} /></View>
              <View style={{ flex: 1 }}>
                <Text style={{ color: dead ? C.mute : C.ink, fontWeight: '800' }}>{i + 1}. {x.n}</Text>
                <Mute>{x.hp} de vida · {REWARDS[i]}</Mute>
              </View>
              <Text style={{ color: dead ? C.teal : C.mute, fontWeight: '800' }}>{dead ? '✔' : i === t.floor ? '⚔️' : '🔒'}</Text>
            </View>
          );
        })}
      </Panel>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  floor: { color: C.ember, fontWeight: '900', letterSpacing: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
});
