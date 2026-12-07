import React, { useRef, useState } from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { useCtx } from '../ctx';
import { GEAR, GEAR_MAX, MEM_MS, clock, fmt, gearBonus, gearCost, memReward, memStart, tourBoard, upgradeGear } from '../game';
import { Btn, C, H, Mute, Panel } from '../ui';
import { play } from '../sfx';

// Relíquias dos dragões + torneio semanal + jogo da memória dos ovos
export default function Extras() {
  return (<><Tournament /><Gear /><Memory /></>);
}

function Tournament() {
  const { g, run, toast } = useCtx();
  const rows = tourBoard(g);
  const me = rows.find((r) => r.me)!;
  const top = rows.slice(0, 5);
  return (
    <Panel style={{ borderColor: C.gold }}>
      <H>🏆 Torneio semanal</H>
      <Mute>Cada vitória na Arena rende pontos. Na virada da semana, os melhores ganham gemas e cartas!</Mute>
      {!!g.tourMsg && (
        <View style={st.msg}>
          <Text style={st.mt}>{g.tourMsg}</Text>
          <Btn label="OK" kind="ghost" onPress={() => run((x) => { x.tourMsg = ''; return true; })} style={{ paddingVertical: 4 }} />
        </View>
      )}
      {top.map((r) => (
        <View key={r.n} style={[st.row, r.me && { backgroundColor: C.panel2 }]}>
          <Text style={st.rk}>{r.rank}º</Text>
          <Text style={[st.nm, r.me && { color: C.gold }]}>{r.n}</Text>
          <Text style={st.pt}>{fmt(r.p)} pts</Text>
        </View>
      ))}
      {me.rank > 5 && (
        <View style={[st.row, { backgroundColor: C.panel2 }]}>
          <Text style={st.rk}>{me.rank}º</Text><Text style={[st.nm, { color: C.gold }]}>Você</Text><Text style={st.pt}>{fmt(me.p)} pts</Text>
        </View>
      )}
      <Mute>Prêmios: 1º 50💎 · 2º 30💎 · 3º 20💎 · top 10 ganha 10💎 e cartas.</Mute>
    </Panel>
  );
}

function Gear() {
  const { g, run, toast } = useCtx();
  return (
    <Panel>
      <H>🛡️ Relíquias dos dragões</H>
      <Mute>Melhore para aumentar o poder dos seus dragões na Arena em +3% por nível (atual: +{Math.round((gearBonus(g) - 1) * 100)}%). Usa moedas e 🔮 essência.</Mute>
      {GEAR.map((it) => {
        const l = g.gear[it.id] || 0;
        const c = gearCost(g, l);
        return (
          <View key={it.id} style={st.row}>
            <Text style={{ fontSize: 30 }}>{it.e}</Text>
            <View style={{ flex: 1 }}>
              <H>{it.n} · nv {l}/{GEAR_MAX}</H>
              {l < GEAR_MAX && <Mute>🪙 {fmt(c.coins)} · 🔮 {c.ess}</Mute>}
            </View>
            <Btn label={l >= GEAR_MAX ? 'MÁX' : 'Melhorar'} kind="teal" disabled={l >= GEAR_MAX || g.coins < c.coins || g.ess < c.ess}
              style={{ paddingHorizontal: 12 }}
              onPress={() => { const m = run((x) => upgradeGear(x, it.id)); if (m) { play('level'); toast(m); } }} />
          </View>
        );
      })}
    </Panel>
  );
}

const EMO = ['🥚', '🐲', '🔥', '💎', '🍀', '⭐'];
type Cell = { e: string; up: boolean; done: boolean };
const deck = (): Cell[] => {
  const a = [...EMO, ...EMO].map((e) => ({ e, up: false, done: false }));
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

// 12 cartas, 6 pares. Você tem 14 jogadas; quanto mais pares, melhor o prêmio.
function Memory() {
  const { g, now, run, toast, openModal } = useCtx();
  const [cells, setCells] = useState<Cell[] | null>(null);
  const [moves, setMoves] = useState(0);
  const [sel, setSel] = useState<number[]>([]);
  const lock = useRef(false);
  const MAXM = 14;
  const pairs = cells ? cells.filter((c) => c.done).length / 2 : 0;
  const wait = g.memT - now;

  const start = (paid: boolean) => {
    const ok = run((x) => memStart(x, paid));
    if (!ok) { toast(paid ? 'Precisa de 2 gemas.' : 'O jogo grátis ainda não renovou.'); return; }
    setCells(deck()); setMoves(0); setSel([]); lock.current = false; play('spin');
  };
  const finish = (p: number) => {
    const m = run((x) => memReward(x, p));
    play(p >= 5 ? 'jackpot' : 'coin');
    openModal({ type: 'info', title: `Memória: ${p} par(es)`, body: m });
    setCells(null);
  };
  const tap = (i: number) => {
    if (!cells || lock.current || cells[i].up || cells[i].done) return;
    const c = cells.map((x, k) => (k === i ? { ...x, up: true } : x));
    const s = [...sel, i];
    play('coin');
    if (s.length < 2) { setCells(c); setSel(s); return; }
    const mv = moves + 1; setMoves(mv); setSel([]);
    const hit = c[s[0]].e === c[s[1]].e;
    if (hit) {
      c[s[0]].done = c[s[1]].done = true; setCells(c);
      const p = c.filter((x) => x.done).length / 2;
      if (p === 6 || mv >= MAXM) setTimeout(() => finish(p), 500);
    } else {
      setCells(c); lock.current = true;
      setTimeout(() => {
        const d = c.map((x, k) => (k === s[0] || k === s[1] ? { ...x, up: false } : x));
        setCells(d); lock.current = false;
        if (mv >= MAXM) finish(d.filter((x) => x.done).length / 2);
      }, 700);
    }
  };

  return (
    <Panel>
      <H>🧠 Memória dos Ovos</H>
      <Mute>Ache os 6 pares em até {MAXM} jogadas. Grátis a cada {MEM_MS / 36e5}h ou 2💎.</Mute>
      {!cells ? (
        <View style={{ gap: 8 }}>
          <Btn label={wait > 0 ? `Grátis em ${clock(wait)}` : 'Jogar grátis'} disabled={wait > 0} onPress={() => start(false)} />
          <Btn label="Jogar por 💎 2" kind="teal" disabled={g.gems < 2} onPress={() => start(true)} />
        </View>
      ) : (
        <>
          <Text style={st.pt}>Jogadas {moves}/{MAXM} · Pares {pairs}/6</Text>
          <View style={st.grid}>
            {cells.map((c, i) => (
              <Pressable key={i} onPress={() => tap(i)} style={[st.card, (c.up || c.done) && { backgroundColor: c.done ? '#2d6a3e' : C.panel2 }]}>
                <Text style={{ fontSize: 30 }}>{c.up || c.done ? c.e : '❔'}</Text>
              </Pressable>
            ))}
          </View>
        </>
      )}
    </Panel>
  );
}

const st = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 6, borderRadius: 10 },
  rk: { color: C.gold, fontWeight: '800', width: 34 },
  nm: { color: C.ink, fontWeight: '700', flex: 1 },
  pt: { color: C.ink, fontWeight: '800' },
  msg: { backgroundColor: C.panel2, borderRadius: 10, padding: 10, gap: 6 },
  mt: { color: C.gold, fontWeight: '700' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
  card: { width: '22%', aspectRatio: 1, borderRadius: 12, backgroundColor: '#3a2a6a', alignItems: 'center', justifyContent: 'center' },
});
