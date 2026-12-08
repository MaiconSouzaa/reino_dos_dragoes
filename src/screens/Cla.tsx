import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { useCtx } from '../ctx';
import { CLAN_BOTS, CLAN_TIERS, DRAGONS, LEAGUES, WORLDS, clanClaim, clanState, fmt, leagueOf } from '../game';
import { Btn, C, H, Mute, Panel } from '../ui';
import { play } from '../sfx';

// Clã (offline), Liga e Bestiário
export default function Cla() {
  const { g, run, toast } = useCtx();
  const st = clanState(g), cur = leagueOf(g.arena.cup || 0), lg = LEAGUES.findIndex((l) => l.n === cur.n), nx = LEAGUES[lg + 1];
  const top = CLAN_TIERS[CLAN_TIERS.length - 1].n;
  const rows = [...st.bots, { n: 'Você', p: st.mine }].sort((a, b) => b.p - a.p);
  return (
    <ScrollView contentContainerStyle={s.wrap}>
      <Panel style={{ borderColor: '#ff9d3c' }}>
        <H>🛡️ Clã {g.clan.name}</H>
        <Mute>Cada giro vale 1 ponto e cada ataque vale 5. Os membros do clã são personagens do jogo (funciona sem internet). Reinicia toda segunda.</Mute>
        <View style={s.bar}><View style={[s.fill, { width: Math.min(100, (st.total / top) * 100) + '%' }]} /></View>
        <Mute>Pontos do clã: {fmt(st.total)} / {fmt(top)}</Mute>
        {CLAN_TIERS.map((t, i) => (
          <View key={i} style={s.row}>
            <Text style={{ color: C.ink, flex: 1 }}>{t.t} · {fmt(t.n)} pts</Text>
            <Btn label={g.clan.got.includes(i) ? 'OK' : 'Pegar'} disabled={g.clan.got.includes(i) || st.total < t.n}
              onPress={() => { toast(run((x) => clanClaim(x, i))); play('level'); }} style={{ paddingHorizontal: 14 }} />
          </View>
        ))}
      </Panel>
      <Panel>
        <H>👥 Membros</H>
        {rows.map((r, i) => (
          <View key={r.n} style={s.row}>
            <Text style={{ color: r.n === 'Você' ? '#ffd24a' : C.ink, flex: 1 }}>{i + 1}. {r.n}</Text>
            <Text style={{ color: C.ink }}>{fmt(r.p)}</Text>
          </View>
        ))}
        <Mute>{CLAN_BOTS.length + 1} membros</Mute>
      </Panel>
      <Panel style={{ borderColor: '#5cc8ff' }}>
        <H>{LEAGUES[lg].e} Liga {LEAGUES[lg].n}</H>
        <Mute>Vença na Arena para subir de liga. Copa atual: {g.arena.cup || 0}{nx ? ' · próxima liga (' + nx.n + ') com ' + nx.min : ' · você é Mestre Dragão!'}</Mute>
        <View style={s.skyline}>{LEAGUES.map((l, i) => <Text key={l.n} style={{ fontSize: 26, opacity: i <= lg ? 1 : 0.25 }}>{l.e}</Text>)}</View>
      </Panel>
      <Panel>
        <H>📖 Bestiário</H>
        <Mute>Dragões libertados: {g.dragons.length}/{DRAGONS.length} · Mundos: {WORLDS.length}</Mute>
        <View style={s.grid}>
          {DRAGONS.map((d) => {
            const has = g.dragons.includes(d.id);
            return (
              <View key={d.id} style={[s.card, { borderColor: has ? d.col : '#444', opacity: has ? 1 : 0.45 }]}>
                <Text style={{ fontSize: 22 }}>{has ? '🐉' : '❔'}</Text>
                <Text style={{ color: has ? d.col : C.mute, fontWeight: '700' }}>{has ? d.n : '???'}</Text>
                <Text style={{ color: C.mute, fontSize: 11 }}>{has ? d.el : 'Bloqueado'}</Text>
              </View>
            );
          })}
        </View>
      </Panel>
    </ScrollView>
  );
}
const s = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 4 },
  bar: { height: 12, backgroundColor: '#2a1f40', borderRadius: 6, overflow: 'hidden', marginVertical: 6 },
  fill: { height: 12, backgroundColor: '#ff9d3c' },
  skyline: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: '#1a1030', borderRadius: 12, padding: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  card: { width: '30%', borderWidth: 1, borderRadius: 10, padding: 8, alignItems: 'center' },
});
