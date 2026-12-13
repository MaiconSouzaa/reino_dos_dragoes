import React, { useRef, useState } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { SvgXml } from 'react-native-svg';
import { useCtx } from '../ctx';
import { MAP_N, STEP_MAX, XTILE, attackNoel, buySteps, clock, dayKey, noelHp, openXTile, santaHug, stepState, xTiles } from '../game';
import { Bar, Btn, C, H, Mute, Panel } from '../ui';
import { santaEvilSvg, santaGoodSvg } from '../art';
import { Burst } from '../fx';
import { play } from '../sfx';
import { speakSanta, speakSantaWin } from '../voice';

// Natal: chefe Papai Noel (efeitos de neve e presentes) e o mapa do Noel com super bônus
export default function Natal() {
  const { g, now, run, toast, openModal } = useCtx();
  const hp = noelHp(g.noel.lvl);
  const shake = useRef(new Animated.Value(0)).current;
  const flash = useRef(new Animated.Value(0)).current;
  const dmgA = useRef(new Animated.Value(0)).current;
  const [hit, setHit] = useState({ k: 0, txt: '', crit: false });
  const s = stepState(g, now);
  const tiles = xTiles(g.xmap.seed);

  const atk = (spend: number) => {
    const r = run((x) => attackNoel(x, spend));
    if (!r) { toast('Energia insuficiente (precisa de ' + spend + ').'); return; }
    play(r.crit ? 'jackpot' : 'hit');
    setHit({ k: hit.k + 1, txt: `-${r.dmg}${r.crit ? ' CRÍTICO!' : ''}`, crit: r.crit });
    shake.setValue(0); flash.setValue(0); dmgA.setValue(0);
    Animated.parallel([
      Animated.sequence([
        Animated.timing(shake, { toValue: 1, duration: 60, useNativeDriver: true }),
        Animated.timing(shake, { toValue: -1, duration: 60, useNativeDriver: true }),
        Animated.timing(shake, { toValue: 1, duration: 60, useNativeDriver: true }),
        Animated.timing(shake, { toValue: 0, duration: 60, useNativeDriver: true }),
      ]),
      Animated.sequence([Animated.timing(flash, { toValue: 1, duration: 80, useNativeDriver: true }), Animated.timing(flash, { toValue: 0, duration: 350, useNativeDriver: true })]),
      Animated.timing(dmgA, { toValue: 1, duration: 900, useNativeDriver: true }),
    ]).start();
    if (r.won.length) { speakSantaWin(); openModal({ type: 'chest', title: 'Papai Noel derrotado!', items: r.won, tier: 3 }); }
  };

  const tap = (i: number) => {
    if (g.xmap.open.includes(i)) { toast(XTILE[tiles[i].t].t + ' (já aberto)'); return; }
    const r = run((x) => openXTile(x, i));
    if (!r) { toast('Sem passos. Espere, ou compre mais.'); return; }
    const big = ['super', 'noel', 'presente', 'treno'].includes(tiles[i].t) || r.includes('COMPLETO');
    play(big ? 'jackpot' : 'coin');
    if (big) openModal({ type: 'info', title: XTILE[tiles[i].t].e + ' ' + XTILE[tiles[i].t].t, body: r }); else toast(r);
  };

  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <Panel style={{ borderColor: '#2fd05a', backgroundColor: '#12281f' }}>
        <H>🎄 Natal no Reino dos Dragões</H>
        <Mute>Enfrente o Papai Noel Sombrio e explore o mapa do Noel com super bônus. Feliz Natal!</Mute>
      </Panel>

      <Panel style={{ alignItems: 'center', borderColor: '#2fd05a', backgroundColor: '#0e2a22' }}>
        <H>🎅 O Papai Noel de verdade</H>
        <Pressable onPress={() => { speakSanta(); play('level'); }}>
          <SvgXml xml={santaGoodSvg()} width={190} height={174} />
        </Pressable>
        <Mute style={{ textAlign: 'center' }}>Toque nele para ouvir "Ho ho ho! Feliz Natal!" · sequência de abraços: {g.santa.streak} dia(s)</Mute>
        <Btn label={g.santa.hug === dayKey() ? 'Já abraçou hoje' : '🤗 Ganhar abraço do Papai Noel'} disabled={g.santa.hug === dayKey()} kind="teal"
          onPress={() => { const r = run((x) => santaHug(x)); speakSanta(); toast(r.msg); play('jackpot'); }} />
      </Panel>

      <Panel style={{ alignItems: 'center', borderColor: '#ff3b3b' }}>
        <Text style={st.lv}>CHEFE DE NATAL · Nível {g.noel.lvl + 1}</Text>
        <View style={{ height: 200, width: 240, alignItems: 'center', justifyContent: 'center' }}>
          <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { borderRadius: 100, backgroundColor: hit.crit ? '#ffd23a' : '#ff3b3b', opacity: flash.interpolate({ inputRange: [0, 1], outputRange: [0, 0.4] }) }]} />
          <Animated.View style={{ transform: [{ translateX: shake.interpolate({ inputRange: [-1, 1], outputRange: [-12, 12] }) }, { rotate: shake.interpolate({ inputRange: [-1, 1], outputRange: ['-4deg', '4deg'] }) }] }}>
            <SvgXml xml={santaEvilSvg()} width={230} height={198} />
          </Animated.View>
          {hit.k > 0 && <Burst k={hit.k} emojis={['❄️', '🎁', '⭐', '🎄', '🔔']} n={14} radius={120} />}
          {hit.k > 0 && (
            <Animated.Text pointerEvents="none" style={{ position: 'absolute', top: 10, fontSize: hit.crit ? 26 : 20, fontWeight: '900', color: hit.crit ? '#ffd23a' : '#fff', textShadowColor: '#000', textShadowRadius: 6,
              opacity: dmgA.interpolate({ inputRange: [0, 0.2, 1], outputRange: [0, 1, 0] }), transform: [{ translateY: dmgA.interpolate({ inputRange: [0, 1], outputRange: [20, -50] }) }] }}>{hit.txt}</Animated.Text>
          )}
        </View>
        <H>Papai Noel Sombrio</H>
        <View style={{ alignSelf: 'stretch', gap: 4 }}>
          <Bar v={Math.max(0, hp - g.noel.dmg)} max={hp} color="#e5483b" />
          <Mute style={{ textAlign: 'center' }}>Vida: {Math.max(0, hp - g.noel.dmg)}/{hp}</Mute>
        </View>
        <View style={st.row}>
          <Btn label="Ataque ⚡5" style={{ flex: 1 }} disabled={g.energy < 5} onPress={() => atk(5)} />
          <Btn label="Super ⚡25" style={{ flex: 1 }} disabled={g.energy < 25} onPress={() => atk(25)} />
          <Btn label="Mega ⚡100" kind="teal" style={{ flex: 1 }} disabled={g.energy < 100} onPress={() => atk(100)} />
        </View>
        <Mute>Seus dragões, lobos e tigres aumentam o dano. Ao vencer: gemas, energia, moedas e um Baú Mágico.</Mute>
      </Panel>

      <Panel style={{ borderColor: '#f3bf4b' }}>
        <H>🎅 Mapa do Papai Noel (super bônus)</H>
        <Mute>Usa os mesmos passos do mapa. Aqui os prêmios são bem maiores, e há um 🎄 SUPER BÔNUS e baús do Noel escondidos.</Mute>
        <Text style={st.big}>👣 {s.n}/{STEP_MAX}{s.n < STEP_MAX ? `  ·  +1 em ${clock(s.next)}` : ''}  ·  {g.xmap.open.length}/{MAP_N}</Text>
        <Btn label="Comprar 5 passos · 💎 4" kind="teal" disabled={g.gems < 4} onPress={() => toast(run((x) => buySteps(x)))} />
      </Panel>
      <View style={st.map}>
        {tiles.map((t, i) => {
          const open = g.xmap.open.includes(i);
          return (
            <Pressable key={i} style={[st.tile, open ? st.open : st.fog]} onPress={() => tap(i)}>
              <Text style={{ fontSize: 26, opacity: open ? 1 : 0.4 }}>{open ? XTILE[t.t].e : t.terr}</Text>
              {!open && <Text style={st.q}>?</Text>}
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  lv: { color: '#ff8a8a', fontWeight: '900', letterSpacing: 1 },
  row: { flexDirection: 'row', gap: 8, alignSelf: 'stretch' },
  big: { color: C.gold, fontSize: 16, fontWeight: '800' },
  map: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, backgroundColor: '#0e2a22', padding: 8, borderRadius: 16, borderWidth: 2, borderColor: '#2fd05a' },
  tile: { width: '18.4%', aspectRatio: 1, borderRadius: 10, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  fog: { backgroundColor: '#24474a', borderColor: '#5a8a8a' },
  open: { backgroundColor: '#fff4e0', borderColor: '#d9a050' },
  q: { position: 'absolute', color: '#fff', fontWeight: '900', fontSize: 14, opacity: 0.7 },
});
