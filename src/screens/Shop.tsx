import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { useCtx } from '../ctx';
import { SHOP, buy, buyDaily, dailyOffers, dayKey, dealIndex, dealPrice } from '../game';
import { Btn, C, H, Mute, Panel } from '../ui';
import { Icon } from '../Art';
import { play } from '../sfx';

const Pic = ({ ic, size = 44 }: { ic: string; size?: number }) =>
  ic.startsWith('e:') ? <Text style={{ fontSize: size * 0.8 }}>{ic.slice(2)}</Text> : <Icon name={ic} size={size} />;

export default function Shop() {
  const { g, run, toast } = useCtx();
  const di = dealIndex();
  const deal = SHOP[di];
  const bought = g.dealDay === dayKey();
  const go = (id: string, isDeal = false) => {
    const m = run((x) => buy(x, id, isDeal));
    toast(m);
    if (m.startsWith('Comprado')) play('coin');
  };
  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <Panel>
        <H>Loja do reino</H>
        <Mute>Aqui só vale a gema que você ganha jogando. Nenhuma compra usa dinheiro de verdade.</Mute>
      </Panel>
      <Panel style={{ borderColor: '#ffd23a' }}>
        <H>🛍️ Loja de hoje (muda todo dia)</H>
        {dailyOffers().map((o) => {
          const done = g.shop2.d === dayKey() && g.shop2.b.includes(o.id);
          return (
            <View key={o.id} style={st.row}>
              <Text style={{ fontSize: 30 }}>{o.e}</Text>
              <View style={{ flex: 1 }}><H>{o.n}</H></View>
              <Btn label={done ? '✔' : `💎 ${o.price}`} disabled={done || g.gems < o.price} style={{ paddingHorizontal: 14 }}
                onPress={() => { const m = run((x) => buyDaily(x, o.id)); toast(m); if (m.startsWith('Comprado')) play('coin'); }} />
            </View>
          );
        })}
      </Panel>
      <Panel style={{ borderColor: C.ember }}>
        <Text style={st.tag}>OFERTA DO DIA · -40%</Text>
        <View style={st.row}>
          <Pic ic={deal.ic} size={54} />
          <View style={{ flex: 1 }}>
            <H>{deal.t}</H>
            <Mute>De 💎 {deal.gems} por 💎 {dealPrice(deal.gems)}. Muda todo dia.</Mute>
          </View>
        </View>
        <Btn label={bought ? 'Já comprada hoje' : `Comprar · 💎 ${dealPrice(deal.gems)}`} disabled={bought || g.gems < dealPrice(deal.gems)} onPress={() => go(deal.id, true)} />
      </Panel>
      {SHOP.map((it) => (
        <Panel key={it.id} style={st.row}>
          <Pic ic={it.ic} />
          <View style={{ flex: 1 }}><H>{it.t}</H></View>
          <Btn label={`💎 ${it.gems}`} kind="teal" disabled={g.gems < it.gems} onPress={() => go(it.id)} style={{ paddingHorizontal: 14 }} />
        </Panel>
      ))}
    </ScrollView>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  tag: { color: C.ember, fontWeight: '900', letterSpacing: 1 },
});
