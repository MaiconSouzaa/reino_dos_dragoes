import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { useCtx } from '../ctx';
import { TRADE_COST, TRADE_DAY, tradeBuy, tradeOffers, tradeSurplus, CARDS, SETS, claimSet, clock, openChest, setDone } from '../game';
import { Btn, C, H, Mute, Panel } from '../ui';
import { CardArt } from '../Art';
import { play } from '../sfx';

export default function Cards() {
  const { g, run, toast, openModal } = useCtx();
  const wait = g.chestT - Date.now();

  const chest = (free: boolean) => {
    const got = run((x) => openChest(x, free));
    if (!got) { toast(free ? 'O baú grátis ainda está fechado.' : 'Precisa de 8 gemas.'); return; }
    openModal({ type: 'chest', title: free ? 'Baú de cartas' : 'Baú de ouro', items: got, tier: free ? 1 : 2 });
  };

  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <Panel style={{ borderColor: '#4ad0ff' }}>
        <H>🔁 Mercado de trocas</H>
        <Mute>Troque {TRADE_COST} cartas repetidas por 1 carta que falta (até {TRADE_DAY} por dia). Repetidas disponíveis: {tradeSurplus(g)}</Mute>
        {tradeOffers(g).length === 0 && <Mute>Você já tem todas as cartas!</Mute>}
        {tradeOffers(g).map((c) => (
          <Btn key={c.id} kind="ghost" label={`${c.e} ${c.n} · ${TRADE_COST} repetidas`} disabled={tradeSurplus(g) < TRADE_COST}
            onPress={() => { const m = run((x) => tradeBuy(x, c.id)); toast(m); if (m.startsWith('Troca')) play('jackpot'); }} />
        ))}
      </Panel>
      <Panel>
        <H>Baús de cartas</H>
        <Btn label={wait > 0 ? `Baú grátis em ${clock(wait)}` : 'Abrir baú grátis (2 cartas)'} kind="teal" disabled={wait > 0} onPress={() => chest(true)} />
        <Btn label="Baú de ouro · 💎 8 (3 cartas)" disabled={g.gems < 8} onPress={() => chest(false)} />
      </Panel>
      {SETS.map((name, s) => {
        const done = setDone(g, s);
        const claimed = g.setsClaimed.includes(s);
        return (
          <Panel key={name}>
            <H>{name}</H>
            <View style={st.grid}>
              {CARDS.filter((c) => c.s === s).map((c) => {
                const n = g.cards[c.id] || 0;
                return (
                  <View key={c.id} style={[st.card, n === 0 && { opacity: 0.35 }]}>
                    {n ? <CardArt id={c.id} size={52} /> : <Text style={{ fontSize: 34 }}>❔</Text>}
                    <Text style={st.cn}>{n ? c.n : '???'}</Text>
                    {n > 1 && <Text style={st.cx}>x{n}</Text>}
                  </View>
                );
              })}
            </View>
            <Mute>Complete para ganhar 💎 10 e ⚡ 20.</Mute>
            <Btn label={claimed ? 'Coleção resgatada' : 'Resgatar prêmio'} kind="teal" disabled={!done || claimed}
              onPress={() => toast(run((x) => claimSet(x, s)))} />
          </Panel>
        );
      })}
    </ScrollView>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  card: { width: '23%', backgroundColor: C.panel2, borderRadius: 12, paddingVertical: 10, alignItems: 'center' },
  cn: { color: C.ink, fontSize: 10, fontWeight: '700', textAlign: 'center' },
  cx: { color: C.gold, fontSize: 11, fontWeight: '800' },
});
