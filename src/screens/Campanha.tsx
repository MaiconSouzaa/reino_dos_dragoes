import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { useCtx } from '../ctx';
import { SAGA, sagaChoose, CAMP_COST, CAMP_N, ELS, WORLDS, campFight, campStage, campTeam, fmt } from '../game';
import { Btn, C, H, Mute, Panel } from '../ui';
import { DragonFull } from '../Art';
import { Burst, ElementFx } from '../fx';
import { play } from '../sfx';

// Campanha dos Reinos: 40 fases, 3 estrelas cada, chefe a cada 5 fases
export default function Campanha() {
  const { g, run, toast, openModal } = useCtx();
  const [k, setK] = useState(0);
  const [last, setLast] = useState<{ i: number; stars: number } | null>(null);
  const team = campTeam(g);
  const total = g.camp.reduce((a, b) => a + b, 0);

  const fight = (i: number) => {
    if (!team.length) { toast('Você precisa de um dragão. Liberte um na aba Dragões.'); return; }
    if (g.energy < CAMP_COST) { toast(`Precisa de ${CAMP_COST} de energia.`); return; }
    const r = run((x) => campFight(x, i));
    if (!r) return;
    const e = campStage(i);
    setK((n) => n + 1); setLast({ i, stars: r.stars });
    play(r.win ? (r.stars === 3 ? 'jackpot' : 'level') : 'coin');
    openModal({ type: 'info', title: r.win ? `${'⭐'.repeat(r.stars)} Vitória!` : 'Derrota', body: `${e.n} (poder ${fmt(r.E)})\nSeu time: ${fmt(r.P)}\n${r.text}` });
  };

  const chapters = Array.from({ length: CAMP_N / 5 }, (_, c) => c);
  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <Panel style={{ borderColor: '#7ad0ff', overflow: 'hidden' }}>
        <ElementFx k={last ? k : 0} el={team[0]?.el || 'fogo'} />
        <H>🗺️ Campanha dos Reinos</H>
        <Mute>Cada fase custa {CAMP_COST} ⚡. Seus 3 dragões mais fortes lutam juntos. Vantagem de elemento aumenta o poder. Mais poder = mais estrelas (⭐ até ⭐⭐⭐). Estrelas: {total}/{CAMP_N * 3}</Mute>
        <View style={st.team}>
          {team.length === 0 && <Mute>Sem dragões ainda.</Mute>}
          {team.map((f) => (
            <View key={f.id} style={{ alignItems: 'center' }}>
              <DragonFull size={44} color={f.col} />
              <Text style={st.sm}>{ELS[f.el]?.e} {f.pow}</Text>
            </View>
          ))}
        </View>
        {last && <View style={{ height: 1 }}><Burst k={k} emojis={last.stars ? ['⭐', '✨'] : ['💨']} n={8} radius={90} /></View>}
      </Panel>
      <Saga />
      {chapters.map((c) => (
        <Panel key={c} style={{ borderColor: WORLDS[c % WORLDS.length].c }}>
          <H>Capítulo {c + 1} · {WORLDS[c % WORLDS.length].n}</H>
          {Array.from({ length: 5 }, (_, j) => c * 5 + j).map((i) => {
            const e = campStage(i), stars = g.camp[i] || 0, open = i <= g.camp.length;
            return (
              <View key={i} style={[st.row, !open && { opacity: 0.45 }]}>
                <Text style={{ fontSize: 26 }}>{e.boss ? '👹' : ELS[e.el].e}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={st.nm}>{i + 1}. {e.n}</Text>
                  <Mute>{ELS[e.el].n} · poder {fmt(e.pow * 3)} · {'⭐'.repeat(stars)}{'☆'.repeat(3 - stars)}</Mute>
                </View>
                <Btn label={open ? (stars ? 'Repetir' : 'Lutar') : '🔒'} kind={e.boss ? 'ember' : 'teal'} disabled={!open || g.energy < CAMP_COST}
                  style={{ paddingHorizontal: 12, paddingVertical: 8 }} onPress={() => fight(i)} />
              </View>
            );
          })}
        </Panel>
      ))}
    </ScrollView>
  );
}
const st = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  team: { flexDirection: 'row', gap: 18, justifyContent: 'center', paddingVertical: 4 },
  sm: { color: C.ink, fontWeight: '800', fontSize: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  nm: { color: C.ink, fontWeight: '800' },
});

function Saga() {
  const { g, run, toast, openModal } = useCtx();
  const c = SAGA[g.saga.ch];
  return (
    <Panel style={{ borderColor: '#b06aff' }}>
      <H>📜 Saga do Dragão Sombrio · capítulo {Math.min(g.saga.ch + 1, SAGA.length)}/{SAGA.length}</H>
      {!c ? <Mute>Você concluiu a saga e domou a sombra. O reino está salvo! 🐉</Mute> : (
        <>
          <Text style={{ color: C.gold, fontWeight: '900' }}>{c.t}</Text>
          <Text style={{ color: C.ink }}>{c.text}</Text>
          <Mute>Objetivo: {c.need} ({Math.min(c.f(g), c.n)}/{c.n})</Mute>
          {c.f(g) >= c.n ? c.ch.map((o, i) => (
            <Btn key={i} label={o[0]} kind={i ? 'ghost' : 'teal'} onPress={() => { const m = run((x) => sagaChoose(x, i)); if (m) { play('jackpot'); openModal({ type: 'info', title: c.t, body: 'Você escolheu: ' + o[0] + '\nPrêmio: ' + m }); } }} />
          )) : <Mute>Cumpra o objetivo para escolher seu caminho.</Mute>}
        </>
      )}
    </Panel>
  );
}
