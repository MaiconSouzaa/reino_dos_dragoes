import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, Easing, ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { SvgXml } from 'react-native-svg';
import { useCtx } from '../ctx';
import { BOARD, DICE_MAX, DICE_PRICE, DTILE, buyDice, clock, diceState, rollDice } from '../game';
import { santaEvilSvg } from '../art';
import { Btn, C, H, Mute, Panel } from '../ui';
import { play } from '../sfx';

const N = 8;
const BW = Math.min(Dimensions.get('window').width, 520) - 32;
const CELL = Math.floor((BW - 8) / N);
const FACE = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
const cellXY = (i: number): [number, number] => {
  if (i <= 7) return [i, 0];
  if (i <= 14) return [7, i - 7];
  if (i <= 21) return [7 - (i - 14), 7];
  return [0, 7 - (i - 21)];
};
const pos = (i: number) => { const [c, r] = cellXY(i); return { x: c * CELL, y: r * CELL }; };

// Mapa dos Dados: role 2 dados, ande pelo tabuleiro e ganhe prêmios em cada casa.
export default function Dados() {
  const { g, now, run, toast, openModal } = useCtx();
  const ds = diceState(g, now);
  const [tok, setTok] = useState(g.dice.pos);
  const [faces, setFaces] = useState<[number, number]>([5, 4]);
  const [busy, setBusy] = useState(false);
  const spin = useRef(new Animated.Value(0)).current;
  const hop = useRef(new Animated.Value(0)).current;
  const px = useRef(new Animated.Value(pos(g.dice.pos).x)).current;
  const py = useRef(new Animated.Value(pos(g.dice.pos).y)).current;
  const timers = useRef<any[]>([]);
  useEffect(() => () => { timers.current.forEach(clearTimeout); }, []);

  const roll = () => {
    if (busy) return;
    const r = run((x) => rollDice(x));
    if (!r) { toast('Sem dados agora. Espere ou compre mais.'); return; }
    setBusy(true); play('spin');
    spin.setValue(0);
    Animated.timing(spin, { toValue: 1, duration: 1000, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
    let k = 0;
    const iv = setInterval(() => {
      k++; setFaces([Math.floor(Math.random() * 6), Math.floor(Math.random() * 6)]);
      if (k >= 10) {
        clearInterval(iv); setFaces([r.a - 1, r.b - 1]); play('coin');
        const t0 = setTimeout(() => walk(r), 450); timers.current.push(t0);
      }
    }, 95);
  };
  const walk = (r: NonNullable<ReturnType<typeof rollDice>>) => {
    const steps = r.path.map((i) => Animated.parallel([
      Animated.timing(px, { toValue: pos(i).x, duration: 230, easing: Easing.inOut(Easing.quad), useNativeDriver: false }),
      Animated.timing(py, { toValue: pos(i).y, duration: 230, easing: Easing.inOut(Easing.quad), useNativeDriver: false }),
      Animated.sequence([
        Animated.timing(hop, { toValue: 1, duration: 115, useNativeDriver: false }),
        Animated.timing(hop, { toValue: 0, duration: 115, useNativeDriver: false }),
      ]),
    ]));
    Animated.sequence(steps).start(() => {
      setTok(r.to); setBusy(false);
      play(r.lap || r.tile === 'jack' ? 'jackpot' : r.tile === 'trap' ? 'level' : 'coin');
      openModal({ type: 'info', title: `${DTILE[r.tile].e} ${DTILE[r.tile].n} — tirou ${r.a + r.b}`, body: r.text || 'Nada por aqui.' });
    });
  };

  const rot = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '720deg'] });
  const bounce = spin.interpolate({ inputRange: [0, 0.3, 0.6, 1], outputRange: [0, -40, 0, 0] });
  const grow = spin.interpolate({ inputRange: [0, 0.3, 1], outputRange: [1, 1.35, 1] });

  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <Panel style={{ borderColor: '#ffd36a' }}>
        <H>🎲 Mapa dos Dados</H>
        <Mute>Role 2 dados e ande pelo tabuleiro. Cada casa dá um prêmio. Dados iguais = jogada grátis. Cuidado com o Papai Noel Mau! Volta completa dá baú, gemas e moedas.</Mute>
        <Text style={st.big}>🎲 {ds.n}/{DICE_MAX}{ds.n < DICE_MAX ? `  ·  próximo em ${clock(ds.next)}` : ''}  ·  Voltas: {g.dice.laps}</Text>

        <View style={[st.board, { width: CELL * N + 8, height: CELL * N + 8 }]}>
          <View style={{ position: 'absolute', left: 4, top: 4, width: CELL * N, height: CELL * N }}>
            {BOARD.map((t, i) => {
              const p = pos(i);
              return (
                <View key={i} style={[st.cell, { left: p.x, top: p.y, width: CELL - 3, height: CELL - 3 }, t === 'start' && { backgroundColor: '#2d6a3e' }, t === 'trap' && { backgroundColor: '#6a1a1a' }, t === 'jack' && { backgroundColor: '#7a5a10' }, (t === 'warp' || t === 'dice') && { backgroundColor: '#3a2a6a' }]}>
                  <Text style={{ fontSize: CELL * 0.46 }}>{DTILE[t].e}</Text>
                </View>
              );
            })}
            <View style={[st.center, { left: CELL + 4, top: CELL + 4, width: CELL * 6 - 8, height: CELL * 6 - 8 }]}>
              <SvgXml xml={santaEvilSvg()} width={CELL * 3.3} height={CELL * 2.85} />
              <View style={st.diceRow}>
                {[0, 1].map((k) => (
                  <Animated.Text key={k} style={[st.die, { transform: [{ rotate: k ? rot : spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '-540deg'] }) }, { translateY: bounce }, { scale: grow }] }]}>{FACE[faces[k]]}</Animated.Text>
                ))}
              </View>
            </View>
            <Animated.View pointerEvents="none" style={[st.tok, { left: Animated.add(px, 2), top: Animated.add(py, Animated.multiply(hop, -10)), width: CELL - 7, height: CELL - 7 }]}>
              <Text style={{ fontSize: CELL * 0.55 }}>🐲</Text>
            </Animated.View>
          </View>
        </View>

        <Btn label={busy ? 'Rolando...' : `🎲 ROLAR DADOS`} disabled={busy || ds.n < 1} onPress={roll} />
        <Btn label={`Comprar 3 dados · 💎 ${DICE_PRICE}`} kind="teal" disabled={busy || g.gems < DICE_PRICE} onPress={() => { if (run((x) => buyDice(x))) { play('coin'); toast('+3 dados!'); } }} />
      </Panel>
      <Panel>
        <H>Casas do tabuleiro</H>
        <Mute>🪙 moedas · ⚡ energia · 💎 gemas · 🃏 carta · 🎁 baú com cartas · 🎲 +2 dados · 🍖 petiscos · 🌀 portal (avança 3) · 👑 jackpot (40 mil + 8💎) · 🎅 Noel Mau (rouba moedas; o escudo protege)</Mute>
      </Panel>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  big: { color: C.gold, fontSize: 16, fontWeight: '800' },
  board: { alignSelf: 'center', backgroundColor: '#1a1030', borderRadius: 16, borderWidth: 3, borderColor: '#ffd36a' },
  cell: { position: 'absolute', backgroundColor: C.panel2, borderRadius: 8, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#ffffff22' },
  center: { position: 'absolute', backgroundColor: '#2a0e18', borderRadius: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#7a1a1a' },
  diceRow: { flexDirection: 'row', gap: 16, marginTop: 2 },
  die: { fontSize: CELL * 1.05, color: '#fff', textShadowColor: '#000', textShadowRadius: 6 },
  tok: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
});
