import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useCtx } from '../ctx';
import { MAP_NAMES, MAP_N, STEP_MAX, TILE, buySteps, clock, mapTiles, openTile, stepState } from '../game';
import { Btn, C, H, Mute, Panel } from '../ui';
import { play } from '../sfx';

// Mapa do tesouro: gaste passos para explorar o terreno. Cada quadrado esconde uma surpresa.
export default function Mapa() {
  const { g, now, run, toast, openModal, goTab } = useCtx();
  const tiles = mapTiles(g.map.seed, g.map.n);
  const s = stepState(g, now);
  const left = MAP_N - g.map.open.length;

  const tap = (i: number) => {
    if (g.map.open.includes(i)) { toast(TILE[tiles[i].t].t + ' (já explorado)'); return; }
    const r = run((x) => openTile(x, i));
    if (!r) { toast('Sem passos. Espere, ou compre mais.'); return; }
    play(tiles[i].t === 'ovo' || tiles[i].t === 'rico' || tiles[i].t === 'bau' ? 'jackpot' : 'coin');
    if (tiles[i].t === 'caverna') openModal({ type: 'info', title: 'Caverna encontrada!', body: r });
    else if (r.includes('MAPA COMPLETO')) openModal({ type: 'info', title: 'Mapa completo!', body: r });
    else toast(r);
  };

  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <Panel>
        <H>Mapa: {MAP_NAMES[g.map.n % MAP_NAMES.length]}</H>
        <Mute>Toque num quadrado para explorar (1 passo). Tem moedas, baús, ovos de dragão, cartas, combates e a entrada da caverna. Explore tudo para ganhar um bônus e liberar um novo mapa.</Mute>
        <Text style={st.big}>👣 {s.n}/{STEP_MAX}{s.n < STEP_MAX ? `  ·  +1 em ${clock(s.next)}` : ''}</Text>
        <Mute>Explorado {g.map.open.length}/{MAP_N} · restam {left} quadrados</Mute>
        <Btn label="Comprar 5 passos · 💎 4" kind="teal" disabled={g.gems < 4} onPress={() => toast(run((x) => buySteps(x)))} />
      </Panel>
      <View style={st.map}>
        {tiles.map((t, i) => {
          const open = g.map.open.includes(i);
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
  map: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, backgroundColor: '#0e2a2a', padding: 8, borderRadius: 16, borderWidth: 2, borderColor: '#7a5a2a' },
  tile: { width: '18.4%', aspectRatio: 1, borderRadius: 10, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  fog: { backgroundColor: '#2c4a52', borderColor: '#4a6a72' },
  open: { backgroundColor: '#e8d7a6', borderColor: '#b88a52' },
  q: { position: 'absolute', color: '#fff', fontWeight: '900', fontSize: 14, opacity: 0.7 },
});
