import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useCtx } from '../ctx';
import { PETS, buyEgg, feed, petNeed } from '../game';
import { Bar, Btn, C, H, Mute, Panel } from '../ui';
import { Pet } from '../Art';

export default function Pets() {
  const { g, run, toast } = useCtx();
  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <Panel>
        <H>Bichos de estimação</H>
        <Mute>Só o bicho ativo dá bônus. Alimente com petiscos para subir de nível (máx. 5). Petiscos: {g.treats}</Mute>
        <Btn label="Chocar ovo misterioso · 💎 15" kind="teal" disabled={g.gems < 15} onPress={() => toast(run((x) => buyEgg(x)))} />
      </Panel>
      {PETS.map((p) => {
        const o = g.pets[p.id];
        return (
          <Panel key={p.id} style={!o && { opacity: 0.55 }}>
            <View style={st.row}>
              {o ? <Pet id={p.id} size={56} /> : <Text style={{ fontSize: 42 }}>❔</Text>}
              <View style={{ flex: 1, gap: 4 }}>
                <H>{o ? p.n : 'Bicho escondido'}</H>
                <Mute>{o ? p.d : 'Choque um ovo para descobrir.'}</Mute>
                {o && <><Bar v={o.x} max={petNeed(o.l)} color={C.gold} /><Mute>Nível {o.l}/5</Mute></>}
              </View>
            </View>
            {o && (
              <View style={st.row}>
                <Btn label="Alimentar 🍖" kind="ghost" style={{ flex: 1 }} onPress={() => toast(run((x) => feed(x, p.id)))} />
                <Btn label={g.active === p.id ? 'Ativo' : 'Ativar'} kind={g.active === p.id ? 'teal' : 'ember'} style={{ flex: 1 }}
                  disabled={g.active === p.id} onPress={() => run((x) => { x.active = p.id; })} />
              </View>
            )}
          </Panel>
        );
      })}
    </ScrollView>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
});
