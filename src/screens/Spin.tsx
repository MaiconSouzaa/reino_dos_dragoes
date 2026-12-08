import React, { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { SvgXml } from 'react-native-svg';
import * as Haptics from 'expo-haptics';
import { useCtx } from '../ctx';
import {
  SYM, Sym, spinStart, spinFinish, world, era, maxEnergy, shieldMax, wIdx, BETS, METER_MAX, nextEnergyIn, clock, currentDragon, eventBoost, goldenNow, nextGolden, flashNow,
  liveInvasion, WORLDS, wheelReady, patrolAmount, streakInfo, daily, DAILY,
} from '../game';
import { Bar, C, Mute } from '../ui';
import { Icon, Scene } from '../Art';
import { spinBtnSvg } from '../art';
import { Banner, Burst, CoinRain } from '../fx';
import { play } from '../sfx';

const KEYS = Object.keys(SYM) as Sym[];
const STOP = [700, 1100, 1500];
const DRAGON_COLORS = ['#ff7a3c', '#5cc8ff', '#b9a6ff'];

// Vibração é um extra: se o aparelho não suportar, o jogo segue normal
const buzz = (win: boolean) => {
  try {
    if (win) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    else Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
  } catch (e) {}
};

function SideBtn({ icon, label, hot, onPress }: { icon: string; label: string; hot?: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={[st.side, hot && { borderColor: C.gold }]}>
      <Text style={{ fontSize: 24 }}>{icon}</Text>
      <Text style={[st.sideT, hot && { color: C.gold }]}>{label}</Text>
      {hot && <View style={st.sideDot} />}
    </Pressable>
  );
}

export default function Spin() {
  const { g, run, toast, openModal, goTab } = useCtx();
  const [reels, setReels] = useState<Sym[]>(['coin', 'sword', 'hammer']);
  const [spinning, setSpinning] = useState(false);
  const [msg, setMsg] = useState('Gire e conquiste o reino!');
  const [auto, setAuto] = useState(false);
  const [rain, setRain] = useState(0);
  const [rainN, setRainN] = useState(18);
  const [banner, setBanner] = useState<{ k: number; t: string } | null>(null);
  const pops = useRef([0, 1, 2].map(() => new Animated.Value(1))).current;
  const autoRef = useRef(false);
  const spinRef = useRef<() => void>(() => {});
  const alive = useRef(true);
  const w = world(g);
  const d = currentDragon(g);
  const now = Date.now();
  const dd = daily(g);
  const missionReady = DAILY.some((m) => (dd.p[m.id] || 0) >= m.n && !dd.c[m.id]);

  useEffect(() => () => { alive.current = false; autoRef.current = false; }, []);

  const stopAuto = () => { autoRef.current = false; setAuto(false); };
  const toggleAuto = () => {
    if (autoRef.current) { stopAuto(); return; }
    autoRef.current = true; setAuto(true);
    if (!spinning) spinRef.current();
  };

  const flash = useRef(new Animated.Value(0)).current;
  const [fx, setFx] = useState<{ k: number; e: string[] } | null>(null);
  const celebrate = (text: string, n: number) => {
    setBanner({ k: Date.now(), t: text });
    const big = n >= 26;
    setFx({ k: Date.now(), e: big ? ['🐲', '🔥', '💎', '⭐', '✨', '🪙'] : n > 0 ? ['🪙', '✨', '⭐'] : ['⭐', '✨'] });
    flash.setValue(0);
    Animated.sequence([
      Animated.timing(flash, { toValue: 1, duration: 90, useNativeDriver: true }),
      Animated.timing(flash, { toValue: 0.2, duration: 120, useNativeDriver: true }),
      Animated.timing(flash, { toValue: big ? 0.9 : 0.5, duration: 80, useNativeDriver: true }),
      Animated.timing(flash, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start();
    setTimeout(() => alive.current && setFx(null), 1500);
    setRainN(n); setRain(Date.now());
    setTimeout(() => alive.current && setRain(0), 2600);
    setTimeout(() => alive.current && setBanner(null), 1700);
  };

  const onSpin = async () => {
    if (spinning) return;
    const out = run((x) => spinStart(x));
    if (!out) {
      if (autoRef.current) stopAuto();
      toast('Sem energia! Espere um pouco ou abra a roleta e os baús.');
      return;
    }
    setSpinning(true);
    play('spin');
    const t0 = Date.now();
    const stopped = [false, false, false];
    await new Promise<void>((res) => {
      const iv = setInterval(() => {
        const el = Date.now() - t0;
        setReels((prev) => prev.map((_, i) => (el >= STOP[i] ? out.syms[i] : KEYS[Math.floor(Math.random() * KEYS.length)])));
        stopped.forEach((s, i) => {
          if (!s && el >= STOP[i]) {
            stopped[i] = true;
            Animated.sequence([
              Animated.timing(pops[i], { toValue: 1.28, duration: 90, useNativeDriver: true }),
              Animated.spring(pops[i], { toValue: 1, friction: 4, useNativeDriver: true }),
            ]).start();
          }
        });
        if (el >= STOP[2]) { clearInterval(iv); res(); }
      }, 80);
    });
    if (!alive.current) return;
    setReels(out.syms);
    buzz(out.kind !== 'none');
    play(out.kind === 'dragon' ? 'jackpot' : out.kind === 'none' ? 'coin' : 'win');
    if (out.kind === 'dragon') celebrate('JACKPOT DE DRAGÕES!', 26);
    else if (out.kind === 'coin') celebrate('CHUVA DE MOEDAS!', 18);
    else if (out.kind !== 'none') celebrate('TRÊS IGUAIS!', 0);
    const r = run((x) => spinFinish(x, out));
    setMsg(r.text);
    setSpinning(false);
    let keepGoing = autoRef.current;
    if (r.next) { openModal({ type: r.next }); keepGoing = false; }
    else if (Math.random() < 0.04) {
      const inv = run((x) => liveInvasion(x));
      if (inv) { setTimeout(() => openModal({ type: 'invasion', body: inv }), 600); keepGoing = false; }
    }
    if (!keepGoing && autoRef.current) stopAuto();
    if (keepGoing) setTimeout(() => alive.current && autoRef.current && spinRef.current(), out.kind === 'none' ? 450 : 1500);
  };
  spinRef.current = onSpin;

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={st.wrap}>
        <View style={st.sides}>
          <SideBtn icon="🎡" label={wheelReady(g) ? 'Pronta!' : clock(g.wheelT - now)} hot={wheelReady(g)} onPress={() => goTab('daily')} />
          <SideBtn icon="🎁" label={now >= g.chestT ? 'Grátis!' : clock(g.chestT - now)} hot={now >= g.chestT} onPress={() => goTab('cards')} />
          <SideBtn icon="📅" label={!streakInfo(g).claimed || missionReady ? 'Pegar!' : 'Missões'} hot={!streakInfo(g).claimed || missionReady} onPress={() => goTab('daily')} />
          <SideBtn icon="🐲" label={patrolAmount(g) > 500 ? 'Coletar!' : 'Dragões'} hot={patrolAmount(g) > 500} onPress={() => goTab('dragons')} />
        </View>

        <View style={st.banner}>
          <Scene world={wIdx(g.lvl)} height={110} />
          <View style={st.bannerText}>
            <Text style={st.bt}>{w.n}</Text>
            <Text style={st.bs}>Era {era(g)} · construções {g.b.reduce((a, b) => a + b, 0)}/25</Text>
          </View>
        </View>

        {flashNow() && (<View style={[st.event, { backgroundColor: '#7a1a8a' }]}><Text style={st.eventT}>{flashNow()!.e} {flashNow()!.n}: {flashNow()!.d}</Text></View>)}
        {goldenNow() ? (
          <View style={st.event}><Text style={st.eventT}>🌟 HORA DOURADA! Moedas +50% agora!</Text></View>
        ) : (
          <View style={st.event}><Text style={st.eventT}>🌟 Próxima Hora Dourada em {clock(nextGolden() - now)}</Text></View>
        )}
        {eventBoost() > 1 && (
          <View style={st.event}><Text style={st.eventT}>🐲 Festa do Dragão! Moedas +50% no fim de semana</Text></View>
        )}

        <View style={st.cab}>
          <View style={st.roof}><Text style={st.roofT}>🎄 NINHO DO DRAGÃO 🎄</Text></View>
          <View style={st.meterRow}>
            <Icon name="egg" size={22} />
            <View style={{ flex: 1 }}><Bar v={g.meter} max={METER_MAX} color="#3cc4b0" /></View>
            <Text style={st.meterT}>{Math.min(g.meter, METER_MAX)}/{METER_MAX}</Text>
          </View>
          <View style={[st.reels, { transform: [{ perspective: 900 }, { rotateX: '6deg' }] }]}>
            {reels.map((r, i) => (
              <View key={i} style={st.reel}>
                <Animated.View style={{ transform: [{ scale: pops[i] }] }}>
                  <Icon name={r} size={66} color={DRAGON_COLORS[i]} />
                </Animated.View>
              </View>
            ))}
            <View style={st.glass} pointerEvents="none" />
          </View>
          <Text style={st.msg}>{msg}</Text>
          <View style={st.betBar}><Text style={st.betT}>{g.bet > 1 ? `APOSTA x${g.bet}` : 'APOSTA x1'}</Text></View>
          <View style={st.energyBar}>
            <View style={{ width: `${Math.min(100, (g.energy / maxEnergy(g)) * 100)}%`, height: '100%', backgroundColor: '#22d3ee' }} />
            <Text style={st.energyT}>{g.energy}/{maxEnergy(g)}{g.energy < maxEnergy(g) ? ` · +1 em ${clock(nextEnergyIn(g))}` : ''}</Text>
          </View>
        </View>

        <View style={st.bets}>
          {BETS.map((b) => (
            <Pressable key={b} onPress={() => run((x) => { x.bet = b; })} style={[st.betChip, g.bet === b && { backgroundColor: C.teal, borderColor: '#fff' }]}>
              <Text style={[st.betChipT, g.bet === b && { color: '#06201c' }]}>x{b}</Text>
            </Pressable>
          ))}
          <Pressable onPress={toggleAuto} style={[st.betChip, auto && { backgroundColor: C.ember, borderColor: '#fff' }]}>
            <Text style={[st.betChipT, auto && { color: '#1a0f08' }]}>{auto ? 'PARAR' : 'AUTO'}</Text>
          </Pressable>
        </View>

        <Pressable onPress={onSpin} disabled={spinning} style={({ pressed }) => [st.spinBtn, pressed && { transform: [{ scale: 0.95 }] }, spinning && { opacity: 0.65 }]}>
          <SvgXml xml={spinBtnSvg()} width={124} height={124} style={StyleSheet.absoluteFill} />
          <Text style={st.spinT}>{spinning ? '...' : 'GIRAR'}</Text>
          <Text style={st.spinS}>-{g.bet} ⚡</Text>
        </Pressable>

        <View style={st.row}>
          <View style={st.half}><Text style={st.big}>{'🛡️'.repeat(g.shield) || '—'}</Text><Mute>Escudos ({g.shield}/{shieldMax(g)})</Mute></View>
          <View style={st.half}>
            <Text style={st.big}>🥚 {d ? `${Math.min(g.dq.f, d.f)}/${d.f}` : '—'}</Text>
            <Mute>{d ? `Resgate de ${d.n}` : 'Todos livres!'}</Mute>
          </View>
        </View>
      </ScrollView>
      {rain > 0 && rainN > 0 && <View style={StyleSheet.absoluteFill} pointerEvents="none"><CoinRain key={rain} count={rainN} /></View>}
      {fx && <Burst k={fx.k} emojis={fx.e} n={22} radius={190} />}
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: '#fff6c8', opacity: flash.interpolate({ inputRange: [0, 1], outputRange: [0, 0.55] }) }]} />
      {banner && <Banner key={banner.k} text={banner.t} />}
    </View>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 14, gap: 12, paddingBottom: 30 },
  sides: { flexDirection: 'row', gap: 8, justifyContent: 'space-between' },
  side: { flex: 1, backgroundColor: C.panel, borderRadius: 14, borderWidth: 1.5, borderColor: C.line, alignItems: 'center', paddingVertical: 8, gap: 2 },
  sideT: { color: C.mute, fontSize: 10, fontWeight: '800' },
  sideDot: { position: 'absolute', top: 4, right: 6, width: 9, height: 9, borderRadius: 5, backgroundColor: C.ember },
  banner: { borderRadius: 16, overflow: 'hidden', height: 110 },
  bannerText: { position: 'absolute', left: 14, bottom: 8 },
  bt: { color: '#fff', fontSize: 22, fontWeight: '800', textShadowColor: '#000a', textShadowRadius: 6 },
  bs: { color: '#ffffffdd', fontSize: 12, textShadowColor: '#000a', textShadowRadius: 4 },
  event: { backgroundColor: C.ember, borderRadius: 12, padding: 10 },
  eventT: { color: '#1a0f08', fontWeight: '800', textAlign: 'center' },
  cab: { backgroundColor: '#7a4a22', borderRadius: 22, padding: 10, gap: 8, borderWidth: 3, borderColor: '#4a2a10', borderBottomWidth: 9, borderBottomColor: '#2c170a', elevation: 10, shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 10, shadowOffset: { width: 0, height: 8 } },
  roof: { backgroundColor: '#8a4fb0', borderRadius: 12, paddingVertical: 8, alignItems: 'center', borderWidth: 2, borderColor: '#5a2a80' },
  roofT: { color: '#fff', fontWeight: '900', fontSize: 20, letterSpacing: 2 },
  meterRow: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#0f2a36', borderRadius: 10, padding: 6 },
  meterT: { color: '#fff', fontWeight: '800', fontSize: 12 },
  reels: { flexDirection: 'row', gap: 8, justifyContent: 'center', backgroundColor: '#3a2210', borderRadius: 14, padding: 8 },
  reel: { flex: 1, height: 96, borderRadius: 10, backgroundColor: '#f4ead2', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#c9b48a' },
  glass: { position: 'absolute', left: 8, right: 8, top: 8, height: 38, borderRadius: 10, backgroundColor: '#ffffff', opacity: 0.12 },
  msg: { color: '#fff3d6', textAlign: 'center', fontSize: 14, fontWeight: '800', minHeight: 20 },
  betBar: { alignSelf: 'center', backgroundColor: '#6a46c9', borderRadius: 10, paddingHorizontal: 18, paddingVertical: 4, borderWidth: 2, borderColor: '#c9b8ff' },
  betT: { color: '#fff', fontWeight: '900', fontSize: 13, letterSpacing: 1 },
  energyBar: { height: 26, backgroundColor: '#0b3a46', borderRadius: 13, overflow: 'hidden', borderWidth: 2, borderColor: '#9fe9f5', justifyContent: 'center' },
  energyT: { position: 'absolute', alignSelf: 'center', color: '#fff', fontWeight: '900', fontSize: 12, textShadowColor: '#000', textShadowRadius: 3 },
  bets: { flexDirection: 'row', gap: 6, justifyContent: 'center', flexWrap: 'wrap' },
  betChip: { paddingHorizontal: 11, paddingVertical: 6, borderRadius: 12, backgroundColor: C.panel, borderWidth: 2, borderColor: C.line },
  betChipT: { color: C.ink, fontWeight: '900' },
  spinBtn: { alignSelf: 'center', width: 124, height: 124, alignItems: 'center', justifyContent: 'center' },
  spinT: { color: '#fff', fontSize: 24, fontWeight: '900', letterSpacing: 2, textShadowColor: '#7a1a12', textShadowRadius: 5 },
  spinS: { color: '#ffe0da', fontWeight: '800', fontSize: 12 },
  row: { flexDirection: 'row', gap: 10 },
  half: { flex: 1, backgroundColor: C.panel, borderRadius: 14, borderWidth: 1, borderColor: C.line, padding: 12, gap: 2 },
  big: { color: C.gold, fontSize: 20, fontWeight: '800' },
});
