import React, { useEffect, useState } from 'react';
import { Modal as RNModal, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { useCtx } from '../ctx';
import { Btn, C } from '../ui';

const STEPS = [
  { tab: 'spin', e: '🎰', t: 'Gire e conquiste', x: 'Toque em GIRAR. Cada giro gasta energia, que volta sozinha. Três espadas atacam uma vila, três martelos saqueiam tesouro e três dragões dão o JACKPOT!' },
  { tab: 'village', e: '🏰', t: 'Construa sua vila', x: 'Use as moedas para melhorar as 5 construções. Ao completar a vila você abre um mundo novo, ganha energia, escudo e mais capacidade.' },
  { tab: 'adv', e: '🧭', t: 'Sempre tem o que fazer', x: 'Na Aventura há baús com tempo, mina, expedições, jardim e a mochila de itens. Nada disso gasta energia: volte sempre para coletar.' },
  { tab: 'map', e: '🗺️', t: 'Mapas e cavernas', x: 'Explore mapas atrás de tesouros e entre nas cavernas para achar ovos de dragão. Cada ovo vira um dragão novo.' },
  { tab: 'arena', e: '🏟️', t: 'Arena e evolução', x: 'Lute com seus dragões, use o elemento certo e junte essência para evoluí-los. Tem raspadinha grátis a cada 4 horas.' },
  { tab: 'natal', e: '🎅', t: 'Natal e chefes', x: 'Enfrente o Papai Noel Sombrio e explore o mapa dele com super bônus. Seus escudos protegem a vila de invasões.' },
  { tab: 'daily', e: '📅', t: 'Volte todo dia', x: 'Missões, roleta, bônus de login, marcos e a história do reino renovam sempre. Boa aventura, herói!' },
];

// Guia interativo da primeira partida: leva você pelas abas principais
export default function Tutorial({ onDone }: { onDone: () => void }) {
  const { goTab } = useCtx();
  const [i, setI] = useState(0);
  const s = STEPS[i];
  useEffect(() => { goTab(s.tab); }, [i]);
  return (
    <RNModal transparent animationType="fade" visible onRequestClose={() => {}}>
      <View style={st.dim}>
        <View style={st.box}>
          <Text style={st.emoji}>{s.e}</Text>
          <Text style={st.title}>{s.t}</Text>
          <Text style={st.txt}>{s.x}</Text>
          <View style={st.dots}>{STEPS.map((_, k) => <View key={k} style={[st.dot, k === i && { backgroundColor: C.gold, width: 18 }]} />)}</View>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Btn label="Pular" kind="ghost" style={{ flex: 1 }} onPress={onDone} />
            <Btn label={i === STEPS.length - 1 ? 'Jogar!' : 'Próximo'} style={{ flex: 2 }} onPress={() => (i === STEPS.length - 1 ? onDone() : setI(i + 1))} />
          </View>
        </View>
      </View>
    </RNModal>
  );
}

const st = StyleSheet.create({
  dim: { flex: 1, backgroundColor: '#000a', justifyContent: 'flex-end', padding: 14 },
  box: { backgroundColor: C.panel, borderRadius: 20, padding: 16, gap: 10, borderWidth: 2, borderColor: C.gold, alignItems: 'center' },
  emoji: { fontSize: 46 },
  title: { color: C.gold, fontSize: 20, fontWeight: '900' },
  txt: { color: C.ink, fontSize: 15, lineHeight: 21, textAlign: 'center' },
  dots: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: C.line },
});
