import React, { useEffect, useState } from 'react';
import { Modal as RNModal, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { useCtx } from '../ctx';
import { Btn, C } from '../ui';

const STEPS = [
  { tab: 'spin', e: '🎰', t: 'Gire e conquiste', x: 'Toque em GIRAR. Cada giro gasta energia, que volta sozinha. Três espadas atacam uma vila rival, três martelos pedem saque, escudos protegem você. Aqui também tem a Hora Dourada e os eventos relâmpago.' },
  { tab: 'village', e: '🏰', t: 'O menu em 5 grupos', x: 'Embaixo estão 5 grupos: Jogar, Dragões, Aventura, Reino e Loja. Toque num grupo e escolha a tela na faixa de cima dele. Uma bolinha vermelha avisa que tem algo para pegar.' },
  { tab: 'village', e: '🏰', t: 'Construa sua vila', x: 'Use as moedas para melhorar as 5 construções. Ao completar a vila você abre um mundo novo, e há 18 mundos. Na Cidade você ganha bônus permanentes.' },
  { tab: 'dragons', e: '🐉', t: 'Liberte dragões', x: 'Complete as missões para resgatar dragões. Eles voam pela tela, passeiam pela vila e lutam por você. Há skins, relíquias e até dragões híbridos.' },
  { tab: 'nest', e: '🥚', t: 'Cuide do Ninho', x: 'Alimente e brinque com seus dragões. Dragão feliz deixa presentes. Aqui também ficam os talentos, o berçário de híbridos e os títulos.' },
  { tab: 'arena', e: '🏟️', t: 'Arena e evolução', x: 'Lute com seus dragões, use o elemento certo e junte essência para evoluí-los. Todo domingo fecha o torneio semanal.' },
  { tab: 'camp', e: '🗺️', t: 'Campanha e Masmorra', x: 'A Campanha tem 40 fases com estrelas e uma saga com escolhas. Na Masmorra você desce sala por sala escolhendo bônus.' },
  { tab: 'boss', e: '👹', t: 'Chefe Mundial', x: 'Um chefe novo toda semana. Ataque, junte dano e pegue prêmios por faixa. Evolua os dragões para bater mais forte.' },
  { tab: 'dice', e: '🎲', t: 'Dados, jogos e eventos', x: 'Role dois dados no tabuleiro, pesque, voe com o dragão, jogue o cassino de cartas e faça o quiz. Os eventos de Natal, Halloween, Páscoa, Carnaval e Junina aparecem nas datas certas.' },
  { tab: 'daily', e: '📅', t: 'Volte todo dia', x: 'Desafios diários com sequência, roleta, bônus de login, marcos e a história do reino renovam sempre. Se o celular for fraco, ligue o modo leve em Ajustes. Boa aventura!' },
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
