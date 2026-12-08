import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { useCtx } from '../ctx';
import { SEA_REW, SKINS, clock, seaClaim, seaState, seasonNext, seasonNow } from '../game';
import { Bar, Btn, C, H, Mute, Panel } from '../ui';
import { play } from '../sfx';

// Evento de temporada: Natal, Halloween, Páscoa, Carnaval e Festa Junina
export default function Evento() {
  const { g, run, toast, openModal } = useCtx();
  const st0 = seaState(g), s = st0.s, nx = seasonNext();
  const lines = (r: any) => [r.gems && `${r.gems}💎`, r.chest && `${r.chest}🃏`, r.ess && `${r.ess}🔮`, r.coins && '🪙', r.skin && '🎨 SKIN'].filter(Boolean).join(' ');
  return (
    <ScrollView contentContainerStyle={st.wrap}>
      {s ? (
        <Panel style={{ borderColor: '#ffd23a' }}>
          <Text style={st.big}>{s.e} {s.n}</Text>
          <Mute>Evento ativo até {s.end.toLocaleDateString('pt-BR')}. Ganhe fichas girando (+1), jogando dados (+1), vencendo na Arena (+3) e fazendo desafios diários (+5). A skin do evento ({SKINS.find((k) => k.id === s.skin)?.n}) é o prêmio final.</Mute>
          <Text style={st.tok}>🎟️ {st0.tok} fichas</Text>
          {SEA_REW.map((r, i) => {
            const done = st0.got.includes(i), ok = st0.tok >= r.t;
            return (
              <View key={i} style={st.row}>
                <View style={{ flex: 1, gap: 3 }}>
                  <Text style={st.nm}>{r.t} fichas · {lines(r.r)}</Text>
                  <Bar v={Math.min(st0.tok, r.t)} max={r.t} color="#ffd23a" />
                </View>
                <Btn label={done ? '✔' : 'Pegar'} kind="teal" disabled={done || !ok} style={{ paddingHorizontal: 12, paddingVertical: 8 }}
                  onPress={() => { const m = run((x) => seaClaim(x, i)); if (m) { play('jackpot'); openModal({ type: 'info', title: s.n, body: m }); } }} />
              </View>
            );
          })}
        </Panel>
      ) : (
        <Panel>
          <H>Nenhum evento agora</H>
          <Mute>Próximo: {nx.e} {nx.n}, começa em {nx.start.toLocaleDateString('pt-BR')} (daqui a {Math.ceil((nx.start.getTime() - Date.now()) / 864e5)} dias).</Mute>
        </Panel>
      )}
      <Panel>
        <H>Calendário de eventos</H>
        <Mute>🎃 Noite das Abóboras (fim de outubro) · 🎄 Festa de Natal (dezembro) · 🎭 Carnaval dos Dragões · 🐰 Páscoa Mágica · 🌽 Festa Junina (junho)</Mute>
      </Panel>
    </ScrollView>
  );
}
const st = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  big: { color: '#ffd23a', fontSize: 22, fontWeight: '900' },
  tok: { color: C.gold, fontWeight: '800', fontSize: 18 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  nm: { color: C.ink, fontWeight: '800' },
});
