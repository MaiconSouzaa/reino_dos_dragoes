import React, { useEffect, useRef, useState } from 'react';
import { Dimensions, Pressable, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { useCtx } from '../ctx';
import { DRAGONS, FLY_FREE, dragonCol, flyEnd, flyStart, flyState } from '../game';
import { Btn, C, H, Mute, Panel } from '../ui';
import { DragonFull } from '../Art';
import { play } from '../sfx';

const W = Math.min(Dimensions.get('window').width, 520) - 56, HT = 300, DX = 50, GAP = 112, PW = 44;
type Ob = { x: number; gy: number; ok: boolean };
type Co = { x: number; y: number };

// Voo do Dragão: toque para bater as asas, passe entre as torres e pegue moedas
export default function Voo() {
  const { g, run, toast, openModal } = useCtx();
  const f = flyState(g);
  const [on, setOn] = useState(false);
  const [, force] = useState(0);
  const S = useRef({ y: HT / 2, vy: 0, obs: [] as Ob[], coins: [] as Co[], dist: 0, got: 0, t: 0, dead: false }).current;
  const iv = useRef<any>(null);
  const mine = DRAGONS.find((d) => d.id === g.dragons[0]);
  const col = mine ? dragonCol(g, mine.id, mine.col) : '#ff7a3c';
  useEffect(() => () => clearInterval(iv.current), []);

  const finish = () => {
    clearInterval(iv.current); setOn(false);
    const m = run((x) => flyEnd(x, S.dist, S.got));
    play('roar');
    openModal({ type: 'info', title: `🐉 Voou ${S.dist} torres`, body: `Moedas pegas: ${S.got}\n${m}` });
  };
  const start = () => {
    if (!run((x) => flyStart(x))) { toast('Sem voos grátis hoje. Precisa de 2 gemas.'); return; }
    Object.assign(S, { y: HT / 2, vy: 0, obs: [], coins: [], dist: 0, got: 0, t: 0, dead: false });
    setOn(true); play('spin');
    iv.current = setInterval(() => {
      S.t++; S.vy += 0.42; S.y += S.vy;
      const sp = 3.2 + Math.min(2, S.dist * 0.04);
      if (S.t % 55 === 1) { const gy = 50 + Math.random() * (HT - GAP - 100); S.obs.push({ x: W + 10, gy, ok: false }); S.coins.push({ x: W + 10 + PW / 2 + 60, y: gy + GAP / 2 }); }
      S.obs.forEach((o) => { o.x -= sp; if (!o.ok && o.x + PW < DX) { o.ok = true; S.dist++; } });
      S.coins.forEach((c) => { c.x -= sp; });
      S.obs = S.obs.filter((o) => o.x > -PW - 10); S.coins = S.coins.filter((c) => c.x > -20);
      let hit = S.y < 4 || S.y > HT - 30;
      S.obs.forEach((o) => { if (DX + 34 > o.x && DX < o.x + PW && (S.y < o.gy || S.y + 24 > o.gy + GAP)) hit = true; });
      S.coins = S.coins.filter((c) => { const near = Math.abs(c.x - (DX + 20)) < 24 && Math.abs(c.y - (S.y + 12)) < 26; if (near) S.got++; return !near; });
      force((n) => n + 1);
      if (hit) finish();
    }, 33);
  };
  const flap = () => { if (on) S.vy = -6.6; };

  return (
    <Panel style={{ borderColor: '#4ad0ff' }}>
      <H>🐉 Voo do Dragão</H>
      <Mute>Toque na tela para bater as asas. Passe entre as torres e pegue moedas. Quanto mais longe, melhor o prêmio. Voos grátis hoje: {Math.max(0, FLY_FREE - f.n)}/{FLY_FREE} (depois, 2💎). Recorde: {f.best}</Mute>
      <Pressable onPress={flap} style={[st.sky, { width: W, height: HT }]}>
        {S.obs.map((o, i) => (
          <React.Fragment key={i}>
            <View style={[st.pillar, { left: o.x, top: 0, height: o.gy, borderBottomLeftRadius: 8, borderBottomRightRadius: 8 }]} />
            <View style={[st.pillar, { left: o.x, top: o.gy + GAP, height: HT - o.gy - GAP, borderTopLeftRadius: 8, borderTopRightRadius: 8 }]} />
          </React.Fragment>
        ))}
        {S.coins.map((c, i) => <Text key={i} style={{ position: 'absolute', left: c.x, top: c.y - 10, fontSize: 20 }}>🪙</Text>)}
        <View style={{ position: 'absolute', left: DX - 14, top: S.y - 8, transform: [{ rotate: `${Math.max(-25, Math.min(40, S.vy * 4))}deg` }] }}>
          <DragonFull size={38} color={col} />
        </View>
        {on && <Text style={st.score}>🏰 {S.dist}   🪙 {S.got}</Text>}
        {!on && <Text style={st.hint}>Toque em "Voar!" para começar</Text>}
      </Pressable>
      {!on && <Btn label="Voar!" onPress={start} />}
    </Panel>
  );
}
const st = StyleSheet.create({
  sky: { alignSelf: 'center', backgroundColor: '#5aa8ff', borderRadius: 12, overflow: 'hidden', borderWidth: 2, borderColor: '#fff3' },
  pillar: { position: 'absolute', width: PW, backgroundColor: '#6b6f7a', borderWidth: 2, borderColor: '#3a3d46' },
  score: { position: 'absolute', top: 8, alignSelf: 'center', left: 0, right: 0, textAlign: 'center', color: '#fff', fontWeight: '900', fontSize: 18, textShadowColor: '#000', textShadowRadius: 4 },
  hint: { position: 'absolute', bottom: 10, left: 0, right: 0, textAlign: 'center', color: '#fff', fontWeight: '800' },
});
