import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { useCtx } from '../ctx';
import { RUNES, RUNE_MAX, fmt, mineCollect, mineCost, mineReady, mineUp, oracle, runeCost, runeLv, runeUp, dayKey, MINE_MAX } from '../game';
import { Btn, C, H, Mute, Panel } from '../ui';
import { play } from '../sfx';

// Templo: Runas permanentes, Oráculo diário e Mina de moedas
export default function Templo() {
  const { g, run, toast, now } = useCtx();
  const rdy = mineReady(g, now);
  return (
    <ScrollView contentContainerStyle={s.wrap}>
      <Panel style={{ borderColor: '#b9a6ff' }}>
        <H>🔮 Oráculo do Dragão</H>
        <Mute>Uma profecia grátis por dia: moedas, gemas, energia, dados ou até um cofre.</Mute>
        <Btn label={g.tpl.orac === dayKey() ? 'Volte amanhã' : 'Consultar o oráculo'} disabled={g.tpl.orac === dayKey()}
          onPress={() => { toast(run((x) => oracle(x))); play('level'); }} />
      </Panel>
      <Panel style={{ borderColor: '#ffd24a' }}>
        <H>⛏️ Mina do Reino · nível {g.tpl.mine.lv}/{MINE_MAX}</H>
        <Mute>Produz moedas sozinha, até 8 horas guardadas. Pronto agora: 🪙 {fmt(rdy)}</Mute>
        <View style={s.row}>
          <Btn label="Coletar" disabled={rdy < 1} onPress={() => { toast(run((x) => mineCollect(x))); play('coin'); }} />
          <Btn label={g.tpl.mine.lv >= MINE_MAX ? 'MÁX' : 'Melhorar 🪙 ' + fmt(mineCost(g))} disabled={g.tpl.mine.lv >= MINE_MAX || g.coins < mineCost(g)}
            onPress={() => { toast(run((x) => mineUp(x))); play('level'); }} />
        </View>
      </Panel>
      <Panel>
        <H>🪨 Runas · bônus de moedas +{2 * runeLv(g)}%</H>
        <Mute>Cada nível de runa dá +2% de moedas em todo o jogo. Custa essência e moedas.</Mute>
        {RUNES.map((r) => {
          const l = g.tpl.runes[r.id] || 0, c = runeCost(l);
          return (
            <View key={r.id} style={s.row}>
              <Text style={{ fontSize: 28 }}>{r.e}</Text>
              <View style={{ flex: 1 }}>
                <Text style={{ color: C.ink, fontWeight: '700' }}>{r.n} · {l}/{RUNE_MAX}</Text>
                {l < RUNE_MAX && <Mute>🔮 {c.ess} · 🪙 {fmt(c.coins)}</Mute>}
              </View>
              <Btn label={l >= RUNE_MAX ? 'MÁX' : 'Melhorar'} disabled={l >= RUNE_MAX || g.ess < c.ess || g.coins < c.coins}
                onPress={() => { toast(run((x) => runeUp(x, r.id))); play('level'); }} style={{ paddingHorizontal: 12 }} />
            </View>
          );
        })}
      </Panel>
    </ScrollView>
  );
}
const s = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 4 },
});
