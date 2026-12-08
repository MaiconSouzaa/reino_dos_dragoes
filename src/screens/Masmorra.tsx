import React, { useRef } from 'react';
import { Animated, ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import * as Haptics from 'expo-haptics';
import { useCtx } from '../ctx';
import { DG_BUFFS, DG_COST, dgEnemy, dgFight, dgPick, dgRetire, dgStart, fighters, fmt } from '../game';
import { Bar, Btn, C, H, Mute, Panel } from '../ui';
import { DragonFull } from '../Art';
import { play } from '../sfx';
import { ElementFx } from '../fx';

// Masmorra sem fim: escolha um dragão, vença salas e pegue 1 de 3 bônus a cada vitória
export default function Masmorra() {
  const { g, run, toast, openModal } = useCtx();
  const r = g.dg.run;
  const fs = fighters(g);
  const shake = useRef(new Animated.Value(0)).current;
  const [fxk, setFxk] = React.useState(0);
  const hitFx = () => {
    setFxk((n) => n + 1);
    shake.setValue(0);
    Animated.sequence([
      Animated.timing(shake, { toValue: 1, duration: 70, useNativeDriver: true }),
      Animated.timing(shake, { toValue: -1, duration: 70, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 0, duration: 70, useNativeDriver: true }),
    ]).start();
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy); } catch (e) {}
  };
  const fight = () => {
    const res = run((x) => dgFight(x));
    if (!res) return;
    hitFx(); play(res.win ? 'hit' : 'roar');
    if (!res.win) openModal({ type: 'info', title: '💀 Fim da descida', body: res.text });
  };
  const f = r ? fs.find((x) => x.id === r.fid) : null;
  const e = r ? dgEnemy(r.room) : null;
  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <Panel style={{ borderColor: '#9a5aff' }}>
        <H>🕳️ Masmorra sem fim</H>
        <Mute>Entrada: {DG_COST} ⚡. Seu dragão luta sozinho sala após sala; a cada vitória você escolhe 1 de 3 bônus. A vida só se recupera um pouco entre as salas. Quando quiser, saia e leve os prêmios (se cair, leva metade). Recorde: sala {g.dg.best}.</Mute>
      </Panel>
      {!r ? (
        <Panel>
          <H>Escolha seu dragão</H>
          {fs.length === 0 && <Mute>Você ainda não tem dragões.</Mute>}
          {fs.map((d) => (
            <View key={d.id} style={st.row}>
              <DragonFull size={40} color={d.col} />
              <View style={{ flex: 1 }}><Text style={st.nm}>{d.n}</Text><Mute>Poder {d.pow} · Vida {fmt(d.pow * 6)}</Mute></View>
              <Btn label="Entrar" disabled={g.energy < DG_COST} style={{ paddingHorizontal: 14, paddingVertical: 8 }} onPress={() => { if (run((x) => dgStart(x, d.id))) play('spin'); }} />
            </View>
          ))}
        </Panel>
      ) : (
        <Panel style={{ borderColor: '#ff5a5a', overflow: 'hidden' }}>
          <ElementFx k={fxk} el={f?.el || 'fogo'} />
          <H>Sala {r.room + 1}{e!.boss ? ' · CHEFE' : ''}</H>
          <View style={st.arena}>
            <Animated.View style={{ transform: [{ translateX: shake.interpolate({ inputRange: [-1, 1], outputRange: [-10, 10] }) }] }}>
              <DragonFull size={70} color={f?.col || '#ff7a3c'} />
            </Animated.View>
            <Text style={{ fontSize: e!.boss ? 64 : 48 }}>{e!.boss ? '👹' : '👾'}</Text>
          </View>
          <Mute>{e!.n} · poder inimigo {fmt(e!.pow)}</Mute>
          <Text style={st.nm}>❤️ {fmt(r.hp)} / {fmt(r.maxhp)}</Text>
          <Bar v={Math.max(0, r.hp)} max={r.maxhp} color={r.hp / r.maxhp > 0.5 ? '#4ad06a' : r.hp / r.maxhp > 0.25 ? '#ffd23a' : '#e5483b'} />
          <Mute>{r.log}</Mute>
          <Text style={st.nm}>{Object.entries(r.buffs).map(([k, n]) => `${DG_BUFFS[k].e}×${n}`).join('  ') || 'Sem bônus ainda'}</Text>
          {r.offer.length > 0 ? (
            <View style={{ gap: 8 }}>
              <H>Escolha um bônus:</H>
              {r.offer.map((b) => (
                <Btn key={b} kind="teal" label={`${DG_BUFFS[b].e} ${DG_BUFFS[b].n} — ${DG_BUFFS[b].d}`} onPress={() => { run((x) => { dgPick(x, b); return true; }); play('level'); }} />
              ))}
            </View>
          ) : (
            <Btn label="⚔️ Lutar!" onPress={fight} />
          )}
          <Btn label={r.room > 0 ? 'Sair e pegar prêmios' : 'Desistir'} kind="ghost" onPress={() => { const m = run((x) => dgRetire(x)); if (m) { play('jackpot'); openModal({ type: 'info', title: 'Saída da masmorra', body: m }); } }} />
        </Panel>
      )}
    </ScrollView>
  );
}
const st = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  nm: { color: C.ink, fontWeight: '800' },
  arena: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', backgroundColor: '#1a1030', borderRadius: 12, padding: 12 },
});
