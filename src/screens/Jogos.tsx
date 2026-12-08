import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { useCtx } from '../ctx';
import Voo from './Voo';
import { CAS_DAY, casCash, casCost, casGuess, casStart, casState, QUIZ, cofreClaim, cofreMax, quizAnswer, quizState, quizToday, FISH_MAX, FLIP_PCT, clock, fishCast, fishReward, fishState, flipPlay, fmt } from '../game';
import { Btn, C, H, Mute, Panel } from '../ui';
import { play } from '../sfx';

// Minijogos: Pesca (reflexo) e Dobro ou Nada (cara ou coroa do dragão)
export default function Jogos() {
  return (<ScrollView contentContainerStyle={st.wrap}><Voo /><Cassino /><Cofre /><Quiz /><Pesca /><Dobro /></ScrollView>);
}

function Pesca() {
  const { g, now, run, toast, openModal } = useCtx();
  const s = fishState(g, now);
  const [phase, setPhase] = useState<'idle' | 'wait' | 'bite'>('idle');
  const t0 = useRef(0);
  const timer = useRef<any>(null);
  const bob = useRef(new Animated.Value(0)).current;
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (phase === 'bite') Animated.loop(Animated.sequence([
      Animated.timing(bob, { toValue: 1, duration: 90, easing: Easing.linear, useNativeDriver: true }),
      Animated.timing(bob, { toValue: 0, duration: 90, easing: Easing.linear, useNativeDriver: true }),
    ])).start(); else { bob.stopAnimation(); bob.setValue(0); }
  }, [phase]);

  const cast = () => {
    if (!run((x) => fishCast(x))) { toast('Sem iscas agora.'); return; }
    setPhase('wait'); play('spin');
    timer.current = setTimeout(() => { t0.current = Date.now(); setPhase('bite'); play('level'); }, 1500 + Math.random() * 2800);
  };
  const pull = () => {
    if (phase === 'wait') { clearTimeout(timer.current); setPhase('idle'); toast('Puxou cedo demais! A isca foi perdida.'); return; }
    if (phase !== 'bite') return;
    const ms = Date.now() - t0.current;
    const r = run((x) => fishReward(x, ms));
    setPhase('idle');
    if (r) { play(r.fish === '💨' ? 'level' : 'jackpot'); openModal({ type: 'info', title: `${r.fish} ${ms}ms`, body: r.text }); }
  };
  return (
    <Panel style={{ borderColor: '#4ad0ff' }}>
      <H>🎣 Pesca do Reino</H>
      <Mute>Lance a isca, espere o peixe morder (a boia treme!) e puxe o mais rápido que puder. Quanto mais rápido, melhor o peixe. Iscas: {s.n}/{FISH_MAX}{s.n < FISH_MAX ? ` · próxima em ${clock(s.next)}` : ''}</Mute>
      <Pressable onPress={pull} style={st.lake}>
        <Text style={{ fontSize: 22, color: '#fff' }}>{phase === 'idle' ? '🌊 🌊 🌊' : phase === 'wait' ? '🌊 aguardando... 🌊' : '❗ PUXA!! ❗'}</Text>
        <Animated.Text style={{ fontSize: 54, transform: [{ translateY: bob.interpolate({ inputRange: [0, 1], outputRange: [0, phase === 'bite' ? 10 : 0] }) }] }}>🎣</Animated.Text>
      </Pressable>
      {phase === 'idle' ? <Btn label="Lançar isca" disabled={s.n < 1} onPress={cast} /> : <Btn label="PUXAR!" kind="teal" onPress={pull} />}
    </Panel>
  );
}

function Dobro() {
  const { g, run, toast } = useCtx();
  const coin = useRef(new Animated.Value(0)).current;
  const [face, setFace] = useState('🪙');
  const [busy, setBusy] = useState(false);
  const go = (pct: number) => {
    if (busy) return;
    setBusy(true); play('spin'); setFace('🪙');
    coin.setValue(0);
    Animated.timing(coin, { toValue: 1, duration: 1100, easing: Easing.out(Easing.quad), useNativeDriver: true }).start(() => {
      const r = run((x) => flipPlay(x, pct));
      setBusy(false);
      if (!r) { toast('Moedas insuficientes para essa aposta.'); return; }
      setFace(r.win ? '👑' : '💀'); play(r.win ? 'jackpot' : 'level');
      toast(r.win ? `Ganhou ${fmt(r.bet)} moedas!` : `Perdeu ${fmt(r.bet)} moedas...`);
    });
  };
  return (
    <Panel style={{ borderColor: '#ffd23a' }}>
      <H>🪙 Dobro ou Nada</H>
      <Mute>Aposte uma parte das suas moedas: 48% de chance de dobrar, senão perde a aposta. Só moedas do jogo, nunca dinheiro de verdade. Jogue com cuidado!</Mute>
      <View style={{ alignItems: 'center', height: 120, justifyContent: 'center' }}>
        <Animated.Text style={{ fontSize: 80, transform: [{ rotateY: coin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '1440deg'] }) }, { translateY: coin.interpolate({ inputRange: [0, 0.4, 1], outputRange: [0, -50, 0] }) }] }}>{face}</Animated.Text>
      </View>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {FLIP_PCT.map((p) => <Btn key={p} label={`${Math.round(p * 100)}%`} kind={p > 0.2 ? 'ghost' : undefined} disabled={busy} style={{ flex: 1 }} onPress={() => go(p)} />)}
      </View>
      <Mute>Vitórias: {g.stat.flip}</Mute>
    </Panel>
  );
}
const st = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  lake: { height: 130, borderRadius: 14, backgroundColor: '#12507a', alignItems: 'center', justifyContent: 'center', gap: 4, borderWidth: 2, borderColor: '#4ad0ff' },
});

function Cofre() {
  const { g, run, toast } = useCtx();
  const max = cofreMax(g), pct = Math.min(1, g.cofre / max);
  return (
    <Panel style={{ borderColor: '#ffb347' }}>
      <H>🐉 Cofre do Dragão</H>
      <Mute>Guarda 10% de tudo o que você ganha nos giros. Abra quando estiver com pelo menos 20% cheio.</Mute>
      <View style={{ height: 16, borderRadius: 8, backgroundColor: '#0006', overflow: 'hidden' }}>
        <View style={{ width: `${pct * 100}%`, height: '100%', backgroundColor: '#ffb347' }} />
      </View>
      <Text style={{ color: C.gold, fontWeight: '800' }}>{fmt(Math.min(g.cofre, max))} / {fmt(max)}</Text>
      <Btn label="Abrir cofre" disabled={pct < 0.2} onPress={() => { const m = run((x) => cofreClaim(x)); if (m) { play('jackpot'); toast('Cofre: ' + m); } }} />
    </Panel>
  );
}

function Quiz() {
  const { g, run } = useCtx();
  const q = quizState(g);
  const [msg, setMsg] = useState('');
  const item = q.i < 3 ? quizToday()[q.i] : null;
  return (
    <Panel style={{ borderColor: '#9a7aff' }}>
      <H>🧠 Quiz do Reino (3 por dia)</H>
      {item ? (
        <>
          <Text style={{ color: C.ink, fontWeight: '800', fontSize: 16 }}>{q.i + 1}/3 · {item.q}</Text>
          {item.o.map((o, i) => (
            <Btn key={i} label={o} kind="ghost" onPress={() => { const r = run((x) => quizAnswer(x, i)); if (r) { play(r.right ? 'jackpot' : 'level'); setMsg((r.right ? '✅ Certo! ' : '❌ Errou. ') + r.text); } }} />
          ))}
        </>
      ) : <Mute>Quiz de hoje concluído ({q.ok}/3 acertos). Volte amanhã!</Mute>}
      {!!msg && <Text style={{ color: C.gold, fontWeight: '700' }}>{msg}</Text>}
    </Panel>
  );
}

const CARD = ['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
function Cassino() {
  const { g, run, toast } = useCtx();
  const c = casState(g), r = c.run;
  const [msg, setMsg] = React.useState('');
  const guess = (hi: boolean) => {
    const o = run((x) => casGuess(x, hi)); if (!o) return;
    play(o.res === 'win' ? 'coin' : o.res === 'lose' ? 'level' : 'spin');
    setMsg(o.res === 'win' ? `✅ Acertou! Saiu ${CARD[o.next]}. Prêmio acumulado: ${fmt(o.pot)}` : o.res === 'lose' ? `❌ Saiu ${CARD[o.next]}. Você perdeu a aposta.` : `🤝 Saiu ${CARD[o.next]} igual. Nada muda.`);
  };
  return (
    <Panel style={{ borderColor: '#ff5a8a' }}>
      <H>🃏 Cassino: Maior ou Menor</H>
      <Mute>Aposte {fmt(casCost(g))} moedas do jogo. Adivinhe se a próxima carta é maior ou menor. Cada acerto multiplica o prêmio por 1,35; retire quando quiser. Partidas hoje: {c.n}/{CAS_DAY}. Só moedas do jogo.</Mute>
      {r ? (
        <>
          <Text style={{ color: '#fff', fontSize: 64, fontWeight: '900', textAlign: 'center' }}>{CARD[r.card]}</Text>
          <Text style={{ color: C.gold, fontWeight: '800', textAlign: 'center' }}>Prêmio: {fmt(r.pot)} · acertos: {r.n}</Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Btn label="⬆ Maior" style={{ flex: 1 }} onPress={() => guess(true)} />
            <Btn label="⬇ Menor" kind="teal" style={{ flex: 1 }} onPress={() => guess(false)} />
          </View>
          <Btn label={r.n ? `Retirar ${fmt(r.pot)}` : 'Acerte 1 vez para retirar'} kind="ghost" disabled={!r.n} onPress={() => { const p = run((x) => casCash(x)); if (p) { play('jackpot'); setMsg(`💰 Retirou ${fmt(p)} moedas!`); } }} />
        </>
      ) : <Btn label={`Jogar · ${fmt(casCost(g))} moedas`} disabled={g.coins < casCost(g) || c.n >= CAS_DAY} onPress={() => { if (run((x) => casStart(x))) { play('spin'); setMsg(''); } }} />}
      {!!msg && <Text style={{ color: C.gold, fontWeight: '700' }}>{msg}</Text>}
    </Panel>
  );
}
