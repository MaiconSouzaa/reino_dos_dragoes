import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { useCtx } from '../ctx';
import { ITEMS, MAPS, MAP_N, STEP_MAX, TILE, buySteps, clock, mapSt, openMapTile, stepState, tilesFor, useBussola } from '../game';
import { Btn, C, H, Mute, Panel } from '../ui';
import { play } from '../sfx';

// Mapas do tesouro: gaste passos para explorar o terreno. Cada mapa tem seus próprios achados.
export default function Mapa() {
  const { g, now, run, toast, openModal, goTab } = useCtx();
  const [sel, setSel] = useState('floresta');
  const def = MAPS.find((m) => m.id === sel)!;
  const stt = mapSt(g, sel);
  const tiles = tilesFor(sel, stt.seed, stt.n);
  const s = stepState(g, now);
  const big = ['ovo', 'rico', 'bau', 'canhao', 'reliquia', 'cristal', 'magma'];

  const tap = (i: number) => {
    if (stt.open.includes(i)) { toast(TILE[tiles[i].t].t + ' (já explorado)'); return; }
    const r = run((x) => openMapTile(x, sel, i));
    if (!r) { toast('Sem passos. Espere, ou compre mais.'); return; }
    play(big.includes(tiles[i].t) ? 'jackpot' : 'coin');
    if (r.includes('MAPA COMPLETO')) openModal({ type: 'info', title: 'Mapa completo!', body: r });
    else if (tiles[i].t === 'caverna' || tiles[i].t === 'canhao') openModal({ type: 'info', title: TILE[tiles[i].t].e + ' ' + TILE[tiles[i].t].t, body: r });
    else toast(r);
  };
  const compass = () => {
    const r = run((x) => useBussola(x, sel));
    if (!r) { toast('Sem bússola, ou o mapa já está todo aberto.'); return; }
    play('coin'); toast('🧭 ' + r);
  };

  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        {MAPS.map((m) => {
          const locked = g.lvl < m.lvl;
          return (
            <Pressable key={m.id} disabled={locked} onPress={() => setSel(m.id)} style={[st.chip, sel === m.id && st.chipOn, locked && { opacity: 0.45 }]}>
              <Text style={{ fontSize: 22 }}>{locked ? '🔒' : m.e}</Text>
              <Text style={st.chipT}>{locked ? `Vila ${m.lvl}` : m.n.split(' ')[0]}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
      <Panel>
        <H>{def.e} {def.n}</H>
        <Mute>Toque num quadrado para explorar (1 passo). Cada mapa esconde achados diferentes. Explore tudo para ganhar bônus e um novo mapa. Novos mapas abrem conforme você avança as vilas.</Mute>
        <Text style={st.big}>👣 {s.n}/{STEP_MAX}{s.n < STEP_MAX ? `  ·  +1 em ${clock(s.next)}` : ''}</Text>
        <Mute>Explorado {stt.open.length}/{MAP_N}</Mute>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Btn label="5 passos · 💎 4" kind="teal" style={{ flex: 1 }} disabled={g.gems < 4} onPress={() => toast(run((x) => buySteps(x)))} />
          <Btn label={`🧭 Bússola (${g.items.bussola || 0})`} kind="ghost" style={{ flex: 1 }} disabled={!(g.items.bussola > 0)} onPress={compass} />
        </View>
      </Panel>
      <View style={st.map}>
        {tiles.map((t, i) => {
          const open = stt.open.includes(i);
          return (
            <Pressable key={i} style={[st.tile, open ? st.open : st.fog]} onPress={() => tap(i)}>
              <Text style={{ fontSize: 26, opacity: open ? 1 : 0.35 }}>{open ? TILE[t.t].e : t.terr}</Text>
              {!open && <Text style={st.q}>?</Text>}
            </Pressable>
          );
        })}
      </View>
      <Btn label="Ir para a Caverna 🕳️" kind="ghost" onPress={() => goTab('cave')} />
    </ScrollView>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  big: { color: C.gold, fontSize: 18, fontWeight: '800' },
  chip: { alignItems: 'center', backgroundColor: C.panel, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 6, borderWidth: 2, borderColor: C.line },
  chipOn: { borderColor: C.gold, backgroundColor: C.panel2 },
  chipT: { color: C.ink, fontSize: 11, fontWeight: '800' },
  map: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, backgroundColor: '#0e2a2a', padding: 8, borderRadius: 16, borderWidth: 2, borderColor: '#7a5a2a' },
  tile: { width: '18.4%', aspectRatio: 1, borderRadius: 10, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  fog: { backgroundColor: '#2c4a52', borderColor: '#4a6a72' },
  open: { backgroundColor: '#e8d7a6', borderColor: '#b88a52' },
  q: { position: 'absolute', color: '#fff', fontWeight: '900', fontSize: 14, opacity: 0.7 },
});
