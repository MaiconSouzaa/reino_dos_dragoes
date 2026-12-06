import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useCtx } from '../ctx';
import {
  SYM, Sym, spinStart, spinFinish, world, era, MAX_ENERGY, nextEnergyIn, clock, currentDragon, eventBoost, liveInvasion,
} from '../game';

// Vibração é um extra: se o aparelho não suportar, o jogo segue normal
const buzz = (win: boolean) => {
  try {
    if (win) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    else Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
  } catch (e) {}
};
import { Btn, C, Mute, Panel } from '../ui';
import { Icon, Scene } from '../Art';

const DRAGON_COLORS = ['#ff7a3c', '#5cc8ff', '#b9a6ff'];

const KEYS = Object.keys(SYM) as Sym[];
const STOP = [700, 1100, 1500];

export default function Spin() {
  const { g, run, toast, openModal } = useCtx();
  const [reels, setReels] = useState<Sym[]>(['coin', 'sword', 'hammer']);
  const [spinning, setSpinning] = useState(false);
  const [msg, setMsg] = useState('Gire e conquiste o reino!');
  const w = world(g);
  const d = currentDragon(g);

  const onSpin = async () => {
    if (spinning) return;
    const out = run((x) => spinStart(x));
    if (!out) { toast('Sem energia! Espere um pouco ou abra a roleta e os baús.'); return; }
    setSpinning(true);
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
      <View style={[st.banner, { backgroundColor: w.c, overflow: 'hidden', padding: 0 }]}>
        <Scene world={g.lvl % 5} height={130} />
        <View style={st.bannerText}>
          <Text style={st.bt}>{w.n}</Text>
          <Text style={st.bs}>Era {era(g)} · construções {g.b.reduce((a, b) => a + b, 0)}/25</Text>
        </View>
      </View>

      {eventBoost() > 1 && (
        <View style={st.event}>
          <Text style={st.eventT}>🐲 Festa do Dragão! Moedas +50% no fim de semana</Text>
        </View>
      )}

      <Panel>
        <View style={st.reels}>
          {reels.map((r, i) => (
            <View key={i} style={st.reel}><Icon name={r} size={66} color={DRAGON_COLORS[i]} /></View>
          ))}
        </View>
        <Text style={st.msg}>{msg}</Text>
        <Btn label={spinning ? 'GIRANDO...' : `GIRAR  (-${g.bet} ⚡)`} onPress={onSpin} disabled={spinning} style={{ paddingVertical: 18 }} />
        <View style={st.bets}>
          {[1, 2, 3, 5].map((b) => (
            <Btn key={b} label={`x${b}`} kind={g.bet === b ? 'teal' : 'ghost'} style={{ flex: 1, paddingVertical: 8 }}
              onPress={() => run((x) => { x.bet = b; })} />
          ))}
        </View>
        <Mute>Aposta maior gasta mais energia e multiplica os prêmios.</Mute>
      </Panel>

      <View style={st.row}>
        <Panel style={st.half}><Text style={st.big}>{g.energy}/{MAX_ENERGY}</Text><Mute>Energia{g.energy < MAX_ENERGY ? ' · +1 em ' + clock(nextEnergyIn(g)) : ''}</Mute></Panel>
        <Panel style={st.half}><Text style={st.big}>{'🛡️'.repeat(g.shield) || '—'}</Text><Mute>Escudos ({g.shield}/3)</Mute></Panel>
      </View>
      <Panel>
        <Text style={st.big}>🥚 {d ? `${Math.min(g.dq.f, d.f)}/${d.f}` : '—'}</Text>
        <Mute>{d ? `Fragmentos para resgatar ${d.n}` : 'Todos os dragões foram resgatados!'}</Mute>
      </Panel>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  banner: { borderRadius: 16, padding: 14 },
  bannerText: { position: 'absolute', left: 14, bottom: 10 },
  bt: { color: '#fff', fontSize: 22, fontWeight: '800', textShadowColor: '#000a', textShadowRadius: 6 },
  bs: { color: '#ffffffcc', fontSize: 13 },
  event: { backgroundColor: C.ember, borderRadius: 12, padding: 10 },
  eventT: { color: '#1a0f08', fontWeight: '800', textAlign: 'center' },
  reels: { flexDirection: 'row', gap: 10, justifyContent: 'center' },
  reel: { width: 92, height: 92, borderRadius: 14, backgroundColor: C.panel2, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.line },
  sym: { fontSize: 50 },
  msg: { color: C.ink, textAlign: 'center', fontSize: 15, fontWeight: '700', minHeight: 22 },
  bets: { flexDirection: 'row', gap: 8 },
  row: { flexDirection: 'row', gap: 12 },
  half: { flex: 1 },
  big: { color: C.gold, fontSize: 22, fontWeight: '800' },
});
