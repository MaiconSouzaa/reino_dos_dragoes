import React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { useCtx } from '../ctx';
import { CAVES, CAVE_DRAGONS, TORCH_MAX, selectCave, caveIncome, clock, collectCave, exploreCave, fmt, hatch, incCost, incubate, speedEgg, torchState } from '../game';
import { Btn, C, H, Mute, Panel } from '../ui';
import { Icon } from '../Art';
import { play } from '../sfx';

const dg = (id: string) => CAVE_DRAGONS.find((d) => d.id === id)!;

// Caverna: explore com tochas para achar ovos, choque na incubadora e ganhe dragões diferentes
export default function Caverna() {
  const { g, now, run, toast, openModal } = useCtx();
  const t = torchState(g, now);
  const inc = caveIncome(g, now);

  const go = () => {
    const r = run((x) => exploreCave(x));
    if (!r) { toast('Sem tochas. Espere ou ache mais no mapa.'); return; }
    play(r.startsWith('🥚') ? 'jackpot' : 'coin');
    if (r.startsWith('🥚')) openModal({ type: 'info', title: 'Ovo encontrado!', body: r }); else toast(r);
  };

  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        {CAVES.map((c) => {
          const locked = g.lvl < c.lvl;
          return (
            <Pressable key={c.id} disabled={locked} onPress={() => run((x) => selectCave(x, c.id))}
              style={{ alignItems: 'center', backgroundColor: g.cav === c.id ? C.panel2 : C.panel, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 6, borderWidth: 2, borderColor: g.cav === c.id ? C.gold : C.line, opacity: locked ? 0.45 : 1 }}>
              <Text style={{ fontSize: 22 }}>{locked ? '🔒' : c.e}</Text>
              <Text style={{ color: C.ink, fontSize: 11, fontWeight: '800' }}>{locked ? `Vila ${c.lvl}` : c.n.split(' ')[0] + ' ' + c.n.split(' ')[2]}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
      <Panel style={{ backgroundColor: '#1a1424' }}>
        <H>{(CAVES.find((c) => c.id === g.cav) ?? CAVES[0]).e} {(CAVES.find((c) => c.id === g.cav) ?? CAVES[0]).n}</H>
        <Mute>Esta caverna tem dragões próprios e dá um achado extra: {(CAVES.find((c) => c.id === g.cav) ?? CAVES[0]).extra}.</Mute>
        <Mute>Cada descida usa 1 tocha (não gasta energia). Quanto mais fundo, maior a chance de ovo. Profundidade: {g.cave.depth}</Mute>
        <Text style={st.big}>🔥 {t.n}/{TORCH_MAX}{t.n < TORCH_MAX ? `  ·  +1 em ${clock(t.next)}` : ''}</Text>
        <Btn label="Descer na caverna" disabled={t.n < 1} onPress={go} />
      </Panel>

      <Panel>
        <H>Bolsa de ovos ({g.cave.bag.length})</H>
        {g.cave.bag.length === 0 && <Mute>Nenhum ovo. Explore a caverna ou o mapa.</Mute>}
        <View style={st.grid}>
          {g.cave.bag.map((id, bi) => (
            <View key={bi} style={[st.egg, { borderColor: dg(id).col }]}>
              <Text style={{ fontSize: 34 }}>🥚</Text>
              <Text style={[st.ra, { color: dg(id).col }]}>{dg(id).ra}</Text>
              <Btn label="Chocar" style={{ paddingVertical: 6, paddingHorizontal: 10 }}
                onPress={() => {
                  const slot = g.cave.inc.findIndex((s) => !s.d);
                  if (slot < 0) { toast('Incubadoras ocupadas.'); return; }
                  run((x) => incubate(x, slot, bi)); play('level');
                }} />
            </View>
          ))}
        </View>
      </Panel>

      <Panel>
        <H>Incubadoras</H>
        {g.cave.inc.map((s, i) => {
          if (!s.d) return <View key={i} style={st.slot}><Text style={st.sn}>Incubadora {i + 1}: vazia</Text></View>;
          const left = s.t - now, d = dg(s.d);
          return (
            <View key={i} style={[st.slot, { borderColor: d.col }]}>
              <Text style={st.sn}>🥚 Ovo {d.ra}</Text>
              {left > 0 ? (
                <>
                  <Text style={st.timer}>Choca em {clock(left)}</Text>
                  <Btn label={`Acelerar · 💎 ${incCost(g, i)}`} kind="teal" disabled={g.gems < incCost(g, i)} onPress={() => toast(run((x) => speedEgg(x, i)))} />
                </>
              ) : (
                <Btn label="Nascer!" onPress={() => {
                  const r = run((x) => hatch(x, i));
                  if (r) { play('jackpot'); openModal({ type: 'info', title: 'Dragão nasceu!', body: r }); }
                }} />
              )}
            </View>
          );
        })}
      </Panel>

      <Panel>
        <H>Meus dragões da caverna ({g.cave.dr.length}/{CAVE_DRAGONS.length})</H>
        <View style={st.grid}>
          {CAVE_DRAGONS.map((d) => {
            const own = g.cave.dr.includes(d.id);
            return (
              <View key={d.id} style={[st.dr, !own && { opacity: 0.3 }]}>
                {own ? <Icon name="dragon" size={54} color={d.col} /> : <Text style={{ fontSize: 40 }}>❔</Text>}
                <Text style={st.sn}>{own ? d.n : '???'}</Text>
                <Text style={[st.ra, { color: d.col }]}>{d.ra}</Text>
              </View>
            );
          })}
        </View>
        <Mute>Cada dragão rende moedas por hora (até 8 horas acumuladas).</Mute>
        <Btn label={inc > 0 ? `Coletar 🪙 ${fmt(inc)}` : 'Nada para coletar'} disabled={inc < 1} onPress={() => { run((x) => collectCave(x)); play('coin'); }} />
      </Panel>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  big: { color: C.gold, fontSize: 18, fontWeight: '800' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  egg: { width: '30%', backgroundColor: C.panel2, borderRadius: 12, padding: 8, alignItems: 'center', gap: 4, borderWidth: 2 },
  dr: { width: '30%', backgroundColor: C.panel2, borderRadius: 12, padding: 8, alignItems: 'center', gap: 2 },
  slot: { backgroundColor: C.panel2, borderRadius: 12, padding: 10, gap: 8, borderWidth: 2, borderColor: 'transparent' },
  sn: { color: C.ink, fontWeight: '800', fontSize: 12, textAlign: 'center' },
  ra: { fontWeight: '800', fontSize: 11 },
  timer: { color: C.gold, fontWeight: '800' },
});
