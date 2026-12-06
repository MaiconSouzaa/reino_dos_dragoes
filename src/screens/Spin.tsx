import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useCtx } from '../ctx';
import {
  SYM, Sym, spinStart, spinFinish, world, era, MAX_ENERGY, METER_MAX, nextEnergyIn, clock, currentDragon, eventBoost,
  liveInvasion, WORLDS, wheelReady, patrolAmount, streakInfo, daily, DAILY,
} from '../game';
import { Bar, C, Mute } from '../ui';
import { Icon, Scene } from '../Art';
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
  const w = world(g);
  const d = currentDragon(g);
  const now = Date.now();
  const dd = daily(g);
  const missionReady = DAILY.some((m) => (dd.p[m.id] || 0) >= m.n && !dd.c[m.id]);

  const onSpin = async () => {
    if (spinning) return;
    const out = run((x) => spinStart(x));
    if (!out) { toast('Sem energia! Espere um pouco ou abra a roleta e os baús.'); return; }
    setSpinning(true);
    play('spin');
    const t0 = Date.now();
    await new Promise<void>((res) => {
      const iv = setInterval(() => {
        const el = Date.now() - t0;
        setReels((prev) => prev.map((_, i) => (el >= STOP[i] ? out.syms[i] : KEYS[Math.floor(Math.random() * KEYS.length)])));
        if (el >= STOP[2]) { clearInterval(iv); res(); }
      }, 80);
    });
    setReels(out.syms);
    buzz(out.kind !== 'none');
    play(out.kind === 'dragon' ? 'jackpot' : out.kind === 'none' ? 'coin' : 'win');
    const r = run((x) => spinFinish(x, out));
    setMsg(r.text);
    setSpinning(false);
    if (r.next) openModal({ type: r.next });
    else if (Math.random() < 0.04) {
      const inv = run((x) => liveInvasion(x));
      if (inv) setTimeout(() => openModal({ type: 'invasion', body: inv }), 600);
    }
  };

  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <View style={st.sides}>
        <SideBtn icon="🎡" label={wheelReady(g) ? 'Pronta!' : clock(g.wheelT - now)} hot={wheelReady(g)} onPress={() => goTab('daily')} />
        <SideBtn icon="🎁" label={now >= g.chestT ? 'Grátis!' : clock(g.chestT - now)} hot={now >= g.chestT} onPress={() => goTab('cards')} />
        <SideBtn icon="📅" label={!streakInfo(g).claimed || missionReady ? 'Pegar!' : 'Missões'} hot={!streakInfo(g).claimed || missionReady} onPress={() => goTab('daily')} />
        <SideBtn icon="🐲" label={patrolAmount(g) > 500 ? 'Coletar!' : 'Dragões'} hot={patrolAmount(g) > 500} onPress={() => goTab('dragons')} />
      </View>

      <View style={st.banner}>
        <Scene world={g.lvl % WORLDS.length} height={110} />
        <View style={st.bannerText}>
          <Text style={st.bt}>{w.n}</Text>
          <Text style={st.bs}>Era {era(g)} · construções {g.b.reduce((a, b) => a + b, 0)}/25</Text>
        </View>
      </View>

      {eventBoost() > 1 && (
        <View style={st.event}><Text style={st.eventT}>🐲 Festa do Dragão! Moedas +50% no fim de semana</Text></View>
      )}

      {/* Caça-níquel */}
      <View style={st.cab}>
        <View style={st.roof}><Text style={st.roofT}>NINHO DO DRAGÃO</Text></View>
        <View style={st.meterRow}>
          <Icon name="egg" size={22} />
          <View style={{ flex: 1 }}><Bar v={g.meter} max={METER_MAX} color="#3cc4b0" /></View>
          <Text style={st.meterT}>{Math.min(g.meter, METER_MAX)}/{METER_MAX}</Text>
        </View>
        <View style={st.reels}>
          {reels.map((r, i) => (
            <View key={i} style={st.reel}><Icon name={r} size={66} color={DRAGON_COLORS[i]} /></View>
          ))}
        </View>
        <Text style={st.msg}>{msg}</Text>
        <View style={st.betBar}>
          <Text style={st.betT}>{g.bet > 1 ? `APOSTA x${g.bet}` : 'APOSTA x1'}</Text>
        </View>
        <View style={st.energyBar}>
          <View style={{ width: `${Math.min(100, (g.energy / MAX_ENERGY) * 100)}%`, height: '100%', backgroundColor: '#22d3ee' }} />
          <Text style={st.energyT}>{g.energy}/{MAX_ENERGY}{g.energy < MAX_ENERGY ? ` · +1 em ${clock(nextEnergyIn(g))}` : ''}</Text>
        </View>
      </View>

      <View style={st.bets}>
        {[1, 2, 3, 5].map((b) => (
          <Pressable key={b} onPress={() => run((x) => { x.bet = b; })} style={[st.betChip, g.bet === b && { backgroundColor: C.teal, borderColor: '#fff' }]}>
            <Text style={[st.betChipT, g.bet === b && { color: '#06201c' }]}>x{b}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable onPress={onSpin} disabled={spinning} style={({ pressed }) => [st.spinBtn, pressed && { transform: [{ scale: 0.96 }] }, spinning && { opacity: 0.6 }]}>
        <Text style={st.spinT}>{spinning ? '...' : 'GIRAR'}</Text>
        <Text style={st.spinS}>-{g.bet} ⚡</Text>
      </Pressable>

      <View style={st.row}>
        <View style={st.half}><Text style={st.big}>{'🛡️'.repeat(g.shield) || '—'}</Text><Mute>Escudos ({g.shield}/3)</Mute></View>
        <View style={st.half}>
          <Text style={st.big}>🥚 {d ? `${Math.min(g.dq.f, d.f)}/${d.f}` : '—'}</Text>
          <Mute>{d ? `Resgate de ${d.n}` : 'Todos livres!'}</Mute>
        </View>
      </View>
    </ScrollView>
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
  cab: { backgroundColor: '#7a4a22', borderRadius: 22, padding: 10, gap: 8, borderWidth: 3, borderColor: '#4a2a10' },
  roof: { backgroundColor: '#8a4fb0', borderRadius: 12, paddingVertical: 8, alignItems: 'center', borderWidth: 2, borderColor: '#5a2a80' },
  roofT: { color: '#fff', fontWeight: '900', fontSize: 20, letterSpacing: 2 },
  meterRow: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#0f2a36', borderRadius: 10, padding: 6 },
  meterT: { color: '#fff', fontWeight: '800', fontSize: 12 },
  reels: { flexDirection: 'row', gap: 8, justifyContent: 'center', backgroundColor: '#3a2210', borderRadius: 14, padding: 8 },
  reel: { flex: 1, height: 96, borderRadius: 10, backgroundColor: '#f4ead2', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#c9b48a' },
  msg: { color: '#fff3d6', textAlign: 'center', fontSize: 14, fontWeight: '800', minHeight: 20 },
  betBar: { alignSelf: 'center', backgroundColor: '#6a46c9', borderRadius: 10, paddingHorizontal: 18, paddingVertical: 4, borderWidth: 2, borderColor: '#c9b8ff' },
  betT: { color: '#fff', fontWeight: '900', fontSize: 13, letterSpacing: 1 },
  energyBar: { height: 26, backgroundColor: '#0b3a46', borderRadius: 13, overflow: 'hidden', borderWidth: 2, borderColor: '#9fe9f5', justifyContent: 'center' },
  energyT: { position: 'absolute', alignSelf: 'center', color: '#fff', fontWeight: '900', fontSize: 12, textShadowColor: '#000', textShadowRadius: 3 },
  bets: { flexDirection: 'row', gap: 8, justifyContent: 'center' },
  betChip: { paddingHorizontal: 22, paddingVertical: 7, borderRadius: 12, backgroundColor: C.panel, borderWidth: 2, borderColor: C.line },
  betChipT: { color: C.ink, fontWeight: '900' },
  spinBtn: { alignSelf: 'center', width: 170, height: 170, borderRadius: 85, backgroundColor: '#e5483b', borderWidth: 6, borderColor: '#ffb4a8', alignItems: 'center', justifyContent: 'center', elevation: 8 },
  spinT: { color: '#fff', fontSize: 34, fontWeight: '900', letterSpacing: 2, textShadowColor: '#7a1a12', textShadowRadius: 4 },
  spinS: { color: '#ffe0da', fontWeight: '800' },
  row: { flexDirection: 'row', gap: 10 },
  half: { flex: 1, backgroundColor: C.panel, borderRadius: 14, borderWidth: 1, borderColor: C.line, padding: 12, gap: 2 },
  big: { color: C.gold, fontSize: 20, fontWeight: '800' },
});
