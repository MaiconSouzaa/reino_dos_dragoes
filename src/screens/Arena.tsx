import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, LayoutChangeEvent, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { useCtx } from '../ctx';
import { ARENA_MAX, ELS, EVO_MAX, LEAGUES, Round, STAGES, SCR, arenaBattle, evoCost, evolve, arenaState, clock, fighters, leagueOf, scratch, scratchReady } from '../game';
import { Bar, Btn, C, H, Mute, Panel } from '../ui';
import { DragonFull } from '../Art';
import { CoinRain } from '../fx';
import { play } from '../sfx';
import Extras from './Extras';

type Res = NonNullable<ReturnType<typeof arenaBattle>>;
const TAC = [
  { id: 'atk', t: '⚔️ Ataque', d: '+20% de dano, -10% de vida' },
  { id: 'def', t: '🛡️ Defesa', d: '+30% de vida' },
  { id: 'fury', t: '💥 Fúria', d: 'Críticos muito mais comuns' },
] as const;

// Arena de Dragões: escolha seu dragão, a tática e veja a batalha com golpes elementais.
export default function Arena() {
  const { g, now, run, toast } = useCtx();
  const fs = fighters(g);
  const [sel, setSel] = useState<string>('');
  const [tac, setTac] = useState<'atk' | 'def' | 'fury'>('atk');
  const [res, setRes] = useState<Res | null>(null);
  const [bars, setBars] = useState({ m: 1, f: 1 });
  const [cur, setCur] = useState<Round | null>(null);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [sw, setSw] = useState(300);
  const proj = useRef(new Animated.Value(0)).current;
  const lungeM = useRef(new Animated.Value(0)).current;
  const lungeF = useRef(new Animated.Value(0)).current;
  const shakeM = useRef(new Animated.Value(0)).current;
  const shakeF = useRef(new Animated.Value(0)).current;
  const dmgA = useRef(new Animated.Value(0)).current;
  const alive = useRef(true);
  useEffect(() => () => { alive.current = false; }, []);
  const s = arenaState(g, now);
  const lg = leagueOf(g.arena.cup);
  const next = LEAGUES.find((l) => l.min > g.arena.cup);
  const me = fs.find((f) => f.id === sel) ?? fs[0];

  const round = (r: Round, i: number, all: Round[], rs: Res) => {
    if (!alive.current) return;
    if (i >= all.length) {
      setDone(true); setBusy(false);
      play(rs.win ? 'jackpot' : 'alarm');
      return;
    }
    const meAtk = r.w === 'me';
    const lunge = meAtk ? lungeM : lungeF, shake = meAtk ? shakeF : shakeM;
    setCur(r); proj.setValue(0); dmgA.setValue(0);
    Animated.sequence([
      Animated.timing(lunge, { toValue: meAtk ? 26 : -26, duration: 140, useNativeDriver: true }),
      Animated.timing(lunge, { toValue: 0, duration: 140, useNativeDriver: true }),
    ]).start();
    Animated.timing(proj, { toValue: 1, duration: 430, easing: Easing.in(Easing.quad), useNativeDriver: true }).start(() => {
      if (!alive.current) return;
      play(r.crit ? 'jackpot' : 'hit');
      setBars({ m: r.hm, f: r.hf });
      Animated.parallel([
        Animated.sequence([
          Animated.timing(shake, { toValue: 12, duration: 50, useNativeDriver: true }),
          Animated.timing(shake, { toValue: -12, duration: 50, useNativeDriver: true }),
          Animated.timing(shake, { toValue: 8, duration: 50, useNativeDriver: true }),
          Animated.timing(shake, { toValue: 0, duration: 50, useNativeDriver: true }),
        ]),
        Animated.timing(dmgA, { toValue: 1, duration: 700, useNativeDriver: true }),
      ]).start();
    });
    setTimeout(() => round(all[i + 1], i + 1, all, rs), 1050);
  };

  const fight = () => {
    if (!me || busy) return;
    const r = run((x) => arenaBattle(x, me.id, tac));
    if (!r) { toast('Sem ingressos da arena. Espere ou volte mais tarde.'); return; }
    setRes(r); setBars({ m: 1, f: 1 }); setCur(null); setDone(false); setBusy(true);
    setTimeout(() => round(r.log[0], 0, r.log, r), 500);
  };

  // origem e destino do projétil
  const from = cur?.w === 'me' ? 70 : sw - 90, to = cur?.w === 'me' ? sw - 90 : 70;
  const el = cur ? (cur.w === 'me' ? res!.me.el : res!.foe.el) : 'fogo';

  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <Panel style={{ borderColor: '#f3bf4b' }}>
        <H>🏟️ Arena de Dragões</H>
        <Text style={st.big}>{lg.e} Liga {lg.n} · 🏆 {g.arena.cup}</Text>
        <Mute>{next ? `Faltam ${next.min - g.arena.cup} troféus para a liga ${next.n}.` : 'Você está na liga máxima!'} Vitórias: {g.arena.wins} · Sequência: {g.arena.streak}</Mute>
        <Text style={st.big}>🎟️ {s.n}/{ARENA_MAX}{s.n < ARENA_MAX ? `  ·  +1 em ${clock(s.next)}` : ''}</Text>
        <Mute>Não gasta energia. Fogo vence Gelo, Gelo vence Terra, Terra vence Raio, Raio vence Fogo, e Luz e Sombra vencem uma à outra.</Mute>
      </Panel>

      {fs.length === 0 ? (
        <Panel><H>Você ainda não tem dragões</H><Mute>Liberte um dragão na aba Dragões ou choque um ovo na Caverna para lutar.</Mute></Panel>
      ) : (
        <>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
            {fs.map((f) => (
              <Pressable key={f.id} disabled={busy} onPress={() => setSel(f.id)} style={[st.fc, (me?.id === f.id) && { borderColor: C.gold, backgroundColor: C.panel2 }]}>
                <DragonFull size={44 + f.stage * 6} color={f.col} />
                <Text style={st.fn}>{f.n}</Text>
                <Text style={{ color: C.mute, fontSize: 10 }}>Nv {f.lv} · {STAGES[f.stage]}</Text>
                <Text style={{ color: ELS[f.el].col, fontSize: 11, fontWeight: '800' }}>{ELS[f.el].e} {ELS[f.el].n} · ⚔️{f.pow}</Text>
              </Pressable>
            ))}
          </ScrollView>
          <View style={{ flexDirection: 'row', gap: 6 }}>
            {TAC.map((t) => (
              <Pressable key={t.id} disabled={busy} onPress={() => setTac(t.id)} style={[st.tac, tac === t.id && { borderColor: C.teal, backgroundColor: '#12383a' }]}>
                <Text style={{ color: C.ink, fontWeight: '800', fontSize: 12 }}>{t.t}</Text>
                <Text style={{ color: C.mute, fontSize: 10, textAlign: 'center' }}>{t.d}</Text>
              </Pressable>
            ))}
          </View>
          {me && (
            <Panel style={{ borderColor: '#a06bd1' }}>
              <H>🔮 Evoluir {me.n} · Nv {me.lv}/{EVO_MAX} ({STAGES[me.stage]})</H>
              <Mute>Essência: {g.ess}. Cada nível dá +12% de poder. Aos níveis 5, 10 e 15 ele muda de estágio e fica maior. A essência vem de batalhas, baús, expedições e do Jardim.</Mute>
              <Btn label={me.lv >= EVO_MAX ? 'Nível máximo' : `Evoluir · 🔮 ${evoCost(me.lv)}`} kind="teal" disabled={busy || me.lv >= EVO_MAX || g.ess < evoCost(me.lv)}
                onPress={() => { const m = run((x) => evolve(x, me.id)); toast(m); play(m.startsWith('EVOLU') ? 'jackpot' : 'level'); }} />
            </Panel>
          )}
          <Btn label={busy ? 'Lutando...' : `Lutar! 🎟️ 1`} disabled={busy || s.n < 1} onPress={fight} />
        </>
      )}

      {res && (
        <View style={st.stage} onLayout={(e: LayoutChangeEvent) => setSw(e.nativeEvent.layout.width)}>
          <View style={st.bars}>
            <View style={{ flex: 1 }}><Text style={st.nm}>{res.me.n}</Text><Bar v={bars.m * 100} max={100} color="#4cc24a" /></View>
            <Text style={{ color: '#fff', fontWeight: '900' }}>VS</Text>
            <View style={{ flex: 1 }}><Text style={[st.nm, { textAlign: 'right' }]}>{res.foe.n} {ELS[res.foe.el].e}</Text><Bar v={bars.f * 100} max={100} color="#e5483b" /></View>
          </View>
          <Animated.View style={[st.dl, { transform: [{ translateX: Animated.add(lungeM, shakeM) }] }]}>
            <DragonFull size={78 + res.me.stage * 10} color={res.me.col} />
          </Animated.View>
          <Animated.View style={[st.dr, { transform: [{ translateX: Animated.add(lungeF, shakeF) }, { scaleX: -1 }] }]}>
            <DragonFull size={92} color={res.foe.col} />
          </Animated.View>
          {cur && !done && (
            <Animated.Text pointerEvents="none" style={{ position: 'absolute', top: 100, left: 0, fontSize: 34,
              opacity: proj.interpolate({ inputRange: [0, 0.05, 0.95, 1], outputRange: [0, 1, 1, 0] }),
              transform: [{ translateX: proj.interpolate({ inputRange: [0, 1], outputRange: [from, to] }) }, { scale: proj.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0.6, 1.4, 1] }) }] }}>
              {ELS[el].e}
            </Animated.Text>
          )}
          {cur && (
            <Animated.Text pointerEvents="none" style={{ position: 'absolute', top: 60, [cur.w === 'me' ? 'right' : 'left']: 40, fontSize: cur.crit ? 28 : 20, fontWeight: '900',
              color: cur.crit ? '#ffd23a' : cur.adv > 1 ? '#ff8a4a' : cur.adv < 1 ? '#9ab' : '#fff', textShadowColor: '#000', textShadowRadius: 5,
              opacity: dmgA.interpolate({ inputRange: [0, 0.2, 1], outputRange: [0, 1, 0] }), transform: [{ translateY: dmgA.interpolate({ inputRange: [0, 1], outputRange: [20, -30] }) }] }}>
              -{cur.d}{cur.crit ? ' CRÍTICO!' : cur.adv > 1 ? ' forte!' : cur.adv < 1 ? ' fraco' : ''}
            </Animated.Text>
          )}
          {done && (
            <View style={st.over}>
              <Text style={{ fontSize: 30, fontWeight: '900', color: res.win ? '#ffd23a' : '#e5595b' }}>{res.win ? '🏆 VITÓRIA!' : '💀 DERROTA'}</Text>
              {res.rew.map((t, i) => <Text key={i} style={{ color: '#fff', fontWeight: '800' }}>{t}</Text>)}
              <Text style={{ color: C.mute }}>Troféus: {res.cup}</Text>
            </View>
          )}
          {done && res.win && <CoinRain count={16} />}
        </View>
      )}

      <Scratch />
      <Extras />
    </ScrollView>
  );
}

// Raspadinha mágica: toque para raspar. 3 símbolos iguais ganham o prêmio.
function Scratch() {
  const { g, now, run, toast } = useCtx();
  const [card, setCard] = useState<{ cells: string[]; win: string | null; text: string } | null>(null);
  const [open, setOpen] = useState<boolean[]>([]);
  const ready = scratchReady(g, now);
  const pops = useRef(Array.from({ length: 9 }, () => new Animated.Value(0))).current;
  const all = card && open.length === 9 && open.every(Boolean);

  const buy = (paid: boolean) => {
    const r = run((x) => scratch(x, paid));
    if (!r) { toast(paid ? 'Precisa de 3 gemas.' : 'A raspadinha grátis ainda não renovou.'); return; }
    pops.forEach((p) => p.setValue(0));
    setCard(r); setOpen(Array(9).fill(false)); play('spin');
  };
  const reveal = (i: number) => {
    if (!card || open[i]) return;
    const o = [...open]; o[i] = true; setOpen(o);
    Animated.spring(pops[i], { toValue: 1, friction: 5, tension: 120, useNativeDriver: true }).start();
    play('coin');
    if (o.every(Boolean) && card.win) play('jackpot');
  };
  const revealAll = () => card && card.cells.forEach((_, i) => setTimeout(() => reveal(i), i * 90));

  return (
    <Panel style={{ borderColor: '#c9b8ff' }}>
      <H>🎟️ Raspadinha Mágica</H>
      <Mute>Uma grátis a cada 4 horas. Ache 3 símbolos iguais: 🪙 moedas, 💎 gemas, ⚡ energia, 🃏 cartas, 🐲 ovo ou 🎁 baú.</Mute>
      {card && (
        <View style={st.grid}>
          {card.cells.map((c, i) => (
            <Pressable key={i} style={[st.cell, open[i] && { backgroundColor: '#fff4e0', borderColor: card.win === c ? '#ffd23a' : '#b88a52' }]} onPress={() => reveal(i)}>
              {open[i]
                ? <Animated.Text style={{ fontSize: 36, transform: [{ scale: pops[i].interpolate({ inputRange: [0, 1], outputRange: [0.2, 1] }) }, { rotate: pops[i].interpolate({ inputRange: [0, 1], outputRange: ['-90deg', '0deg'] }) }] }}>{c}</Animated.Text>
                : <Text style={{ fontSize: 28, color: '#fff', fontWeight: '900' }}>✦</Text>}
            </Pressable>
          ))}
        </View>
      )}
      {card && !all && <Btn label="Revelar tudo" kind="ghost" onPress={revealAll} />}
      {all && <Text style={[st.big, { textAlign: 'center', color: card!.win ? '#ffd23a' : C.mute }]}>{card!.text}</Text>}
      {all && card!.win && <CoinRain count={14} />}
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Btn label={ready ? 'Raspadinha grátis' : `Grátis em ${clock(g.scratchT - now)}`} kind="teal" style={{ flex: 1 }} disabled={!ready || (!!card && !all)} onPress={() => buy(false)} />
        <Btn label="Comprar · 💎 3" style={{ flex: 1 }} disabled={g.gems < 3 || (!!card && !all)} onPress={() => buy(true)} />
      </View>
    </Panel>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  big: { color: C.gold, fontSize: 16, fontWeight: '800' },
  fc: { alignItems: 'center', backgroundColor: C.panel, borderRadius: 12, padding: 8, borderWidth: 2, borderColor: C.line, minWidth: 96 },
  fn: { color: C.ink, fontWeight: '800', fontSize: 12 },
  tac: { flex: 1, alignItems: 'center', backgroundColor: C.panel, borderRadius: 10, padding: 6, borderWidth: 2, borderColor: C.line, gap: 2 },
  stage: { height: 250, borderRadius: 16, backgroundColor: '#2a1a3a', overflow: 'hidden', borderWidth: 2, borderColor: '#7a5aaa' },
  bars: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 10 },
  nm: { color: '#fff', fontWeight: '800', fontSize: 12 },
  dl: { position: 'absolute', left: 14, bottom: 14 },
  dr: { position: 'absolute', right: 14, bottom: 14 },
  over: { ...StyleSheet.absoluteFillObject, backgroundColor: '#000b', alignItems: 'center', justifyContent: 'center', gap: 4 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
  cell: { width: '30%', aspectRatio: 1, borderRadius: 12, backgroundColor: '#6a46c9', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#c9b8ff' },
});
