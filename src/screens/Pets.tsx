import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { useCtx } from '../ctx';
import { PETS, buyEgg, equip, feed, petNeed, unequip2 } from '../game';
import { Bar, Btn, C, H, Mute, Panel } from '../ui';
import { Pet } from '../Art';

export default function Pets() {
  const { g, run, toast } = useCtx();
  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <Panel>
        <H>Bichos de estimação</H>
        <Mute>Você pode equipar 2 bichos ao mesmo tempo, e cada um dá o seu bônus. Alimente com petiscos para subir de nível (máx. 5). Petiscos: {g.treats}</Mute>
        <Btn label="Chocar ovo misterioso · 💎 15" kind="teal" disabled={g.gems < 15} onPress={() => toast(run((x) => buyEgg(x)))} />
      </Panel>
      <Panel>
        <H>Equipados</H>
        <View style={st.row}>
          {[g.active, g.active2].map((id, i) => (
            <View key={i} style={{ flex: 1, alignItems: 'center', gap: 4, backgroundColor: C.panel2, borderRadius: 12, padding: 8 }}>
              <Mute>Slot {i + 1}</Mute>
              {id ? <Pet id={id} size={50} /> : <Text style={{ fontSize: 36 }}>➕</Text>}
              <Text style={{ color: C.ink, fontWeight: '800', fontSize: 12 }}>{id ? PETS.find((x) => x.id === id)?.n : 'Vazio'}</Text>
              {i === 1 && !!g.active2 && <Btn kind="ghost" label="Tirar" onPress={() => run((x) => unequip2(x))} style={{ paddingVertical: 4 }} />}
            </View>
          ))}
        </View>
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
                <Btn label={g.active === p.id ? 'Slot 1 ✔' : 'Slot 1'} kind={g.active === p.id ? 'teal' : 'ember'} style={{ flex: 1 }}
                  disabled={g.active === p.id} onPress={() => run((x) => equip(x, p.id, 1))} />
                <Btn label={g.active2 === p.id ? 'Slot 2 ✔' : 'Slot 2'} kind={g.active2 === p.id ? 'teal' : 'ember'} style={{ flex: 1 }}
                  disabled={g.active2 === p.id} onPress={() => run((x) => equip(x, p.id, 2))} />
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
