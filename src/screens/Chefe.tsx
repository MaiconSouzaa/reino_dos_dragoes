import React, { useRef, useState } from 'react';
import { Animated, Easing, ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { useCtx } from '../ctx';
import { campTeam, BOSS_HP, BOSS_TIERS, FLASH, bossAttack, bossClaim, bossCommunity, bossHits, clock, fmt, flashNow, nextFlash, wbossOf, BOSS_HITS_MAX } from '../game';
import { Bar, Btn, C, H, Mute, Panel } from '../ui';
import { Burst, ElementFx } from '../fx';
import { play } from '../sfx';

// Chefe Mundial da semana + eventos relâmpago
export default function Chefe() {
  const { g, now, run, toast } = useCtx();
  const boss = wbossOf(g.boss.wk || '');
  const hits = bossHits(g, now);
  const shake = useRef(new Animated.Value(0)).current;
  const [hit, setHit] = useState({ k: 0, d: 0, crit: false });
  const fl = flashNow();
  const nf = nextFlash();
  const comm = bossCommunity(g);

  const attack = () => {
    const r = run((x) => bossAttack(x));
    if (!r) { toast(hits.n < 1 ? 'Sem ataques agora.' : 'Você precisa de pelo menos 1 dragão (liberte um na aba Dragões).'); return; }
    play(r.crit ? 'jackpot' : 'coin');
    setHit((h) => ({ k: h.k + 1, d: r.dmg, crit: r.crit }));
    shake.setValue(0);
    Animated.sequence([
      Animated.timing(shake, { toValue: 1, duration: 60, useNativeDriver: true }),
      Animated.timing(shake, { toValue: -1, duration: 60, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 0.6, duration: 60, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 0, duration: 80, useNativeDriver: true }),
    ]).start();
  };

  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <Panel style={{ borderColor: fl ? '#ffd23a' : C.line }}>
        <H>{fl ? `${fl.e} EVENTO RELÂMPAGO: ${fl.n}` : '⚡ Eventos relâmpago'}</H>
        {fl ? <Text style={st.hot}>{fl.d} Acaba em {clock(fl.endsIn)}.</Text>
          : <Mute>Próximo evento em {clock(nf - now)}. Acontecem às 10h, 15h e 21h por 30 minutos.</Mute>}
        {FLASH.map((f) => <Mute key={f.id}>{f.e} {f.n}: {f.d}</Mute>)}
      </Panel>

      <Panel style={{ borderColor: '#ff3b3b', alignItems: 'center', overflow: 'hidden' }}>
        <ElementFx k={hit.k} el={campTeam(g)[0]?.el || 'fogo'} />
        <Text style={st.tag}>CHEFE MUNDIAL DA SEMANA</Text>
        <View style={{ height: 150, alignItems: 'center', justifyContent: 'center' }}>
          <Animated.Text style={{ fontSize: 110, transform: [{ translateX: shake.interpolate({ inputRange: [-1, 1], outputRange: [-14, 14] }) }, { rotate: shake.interpolate({ inputRange: [-1, 1], outputRange: ['-5deg', '5deg'] }) }] }}>{boss.e}</Animated.Text>
          {hit.k > 0 && <Burst k={hit.k} emojis={['💥', '🔥', '⭐']} n={10} radius={100} />}
          {hit.k > 0 && <Text style={[st.dmg, hit.crit && { color: '#ffd23a', fontSize: 26 }]}>{hit.crit ? 'CRÍTICO! ' : ''}-{fmt(hit.d)}</Text>}
        </View>
        <H>{boss.n}</H>
        <View style={{ width: '100%' }}><Bar v={Math.min(comm, BOSS_HP)} max={BOSS_HP} color="#e5483b" /></View>
        <Mute>Vida do reino: {fmt(Math.max(0, BOSS_HP - comm))} restantes · Seu dano: {fmt(g.boss.dmg)}</Mute>
        <Text style={st.hits}>⚔️ Ataques: {hits.n}/{BOSS_HITS_MAX}{hits.n < BOSS_HITS_MAX ? ` · próximo em ${clock(hits.next)}` : ''}</Text>
        <Btn label="ATACAR!" disabled={hits.n < 1} onPress={attack} style={{ alignSelf: 'stretch' }} />
        <Mute>Seus 3 dragões mais fortes atacam juntos. Evolua dragões e use relíquias e talentos para dar mais dano.</Mute>
      </Panel>

      <Panel>
        <H>Prêmios por dano (renovam toda semana)</H>
        {BOSS_TIERS.map((t, i) => {
          const done = g.boss.got.includes(i), ok = g.boss.dmg >= t.d;
          return (
            <View key={i} style={st.row}>
              <View style={{ flex: 1 }}>
                <Text style={st.nm}>{fmt(t.d)} de dano</Text>
                <Mute>{t.r.gems}💎 · {t.r.chest} carta(s){t.r.ess ? ` · ${t.r.ess}🔮` : ''}</Mute>
              </View>
              <Btn label={done ? '✔' : 'Pegar'} kind="teal" disabled={done || !ok} style={{ paddingHorizontal: 14, paddingVertical: 8 }}
                onPress={() => { const m = run((x) => bossClaim(x, i)); if (m) { play('jackpot'); toast('Prêmio: ' + m); } }} />
            </View>
          );
        })}
        {!!g.bossMsg && (
          <View style={st.msg}><Text style={st.hot}>{g.bossMsg}</Text><Btn label="OK" kind="ghost" onPress={() => run((x) => { x.bossMsg = ''; return true; })} style={{ paddingVertical: 4 }} /></View>
        )}
      </Panel>
    </ScrollView>
  );
}
const st = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  tag: { color: '#ff7a7a', fontWeight: '900', letterSpacing: 2 },
  hot: { color: '#ffd23a', fontWeight: '800' },
  hits: { color: C.gold, fontWeight: '800', fontSize: 16 },
  dmg: { position: 'absolute', top: 4, color: '#fff', fontSize: 20, fontWeight: '900', textShadowColor: '#000', textShadowRadius: 6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  nm: { color: C.ink, fontWeight: '800' },
  msg: { backgroundColor: C.panel2, borderRadius: 10, padding: 10, gap: 6 },
});
