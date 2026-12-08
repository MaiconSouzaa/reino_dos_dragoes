import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { useCtx } from '../ctx';
import { DRAGONS, compTap, BN, WORLDS, wIdx, cost, era, fmt, upgrade, world } from '../game';
import { Bar, Btn, C, H, Mute, Panel } from '../ui';
import VillageScene from '../Art';
import { play } from '../sfx';
import { Weather, weatherNow } from '../fx';
import { DragonFull } from '../Art';
import { Animated, Easing, Pressable } from 'react-native';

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
        {!g.light && <Weather height={330} />}
        <Companion />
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

// Dragão companheiro: passeia pela vila; toque para pegar um presente (a cada 30 min)
function Companion() {
  const { g, now, run, toast } = useCtx();
  const x = React.useRef(new Animated.Value(0)).current;
  const [dir, setDir] = React.useState(1);
  React.useEffect(() => {
    let alive = true, d = 1;
    const go = () => {
      if (!alive) return;
      Animated.timing(x, { toValue: d, duration: 7000, easing: Easing.inOut(Easing.sin), useNativeDriver: true }).start(() => { d = d ? 0 : 1; setDir(d ? 1 : -1); go(); });
    };
    go();
    return () => { alive = false; x.stopAnimation(); };
  }, []);
  const mine = g.dragons[0] ? DRAGONS.find((d) => d.id === g.dragons[0]) : null;
  if (!mine) return null;
  const ready = now >= g.comp.t;
  const tap = () => { const m = run((s) => compTap(s)); toast(m || 'Ele está descansando. Volte mais tarde.'); };
  return (
    <Animated.View style={{ position: 'absolute', bottom: 6, left: 6, transform: [{ translateX: x.interpolate({ inputRange: [0, 1], outputRange: [0, 200] }) }] }}>
      <Pressable onPress={tap} hitSlop={10}>
        <DragonFull size={46} color={mine.col} flip={dir === -1} />
        {ready && <Text style={{ position: 'absolute', top: -8, right: 4, fontSize: 20 }}>🎁</Text>}
      </Pressable>
    </Animated.View>
  );
}
