import React, { useState } from 'react';
import { Modal as RNModal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useCtx } from '../ctx';
import {
  makeAttack, resolveAttack, makeRaid, applyPrize, raidDone, world, BN, Prize,
} from '../game';
import { Btn, C, H, Mute } from '../ui';

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <RNModal transparent animationType="fade" visible onRequestClose={() => {}}>
      <View style={st.dim}><View style={st.box}>{children}</View></View>
    </RNModal>
  );
}

export function AttackModal() {
  const { g, run, closeModal } = useCtx();
  const [a] = useState(() => makeAttack(g));
  const [res, setRes] = useState('');
  const w = world(g);
  const hit = () => { if (!res) setRes(run((x) => resolveAttack(x, a))); };
  return (
    <Shell>
      <H>Ataque à vila de {a.rival}</H>
      <Mute>Escolha o prédio que você quer atacar.</Mute>
      <View style={st.row}>
        {a.picks.map((i) => (
          <Pressable key={i} style={st.tile} onPress={hit}>
            <Text style={{ fontSize: 40 }}>{w.e[i]}</Text>
            <Mute>{BN[i]}</Mute>
          </Pressable>
        ))}
      </View>
      {!!res && <Text style={st.res}>{res}</Text>}
      {!!res && <Btn label="Fechar" onPress={closeModal} />}
    </Shell>
  );
}

export function RaidModal() {
  const { g, run, closeModal } = useCtx();
  const [prizes] = useState<Prize[]>(() => makeRaid(g));
  const [open, setOpen] = useState<Record<number, string>>({});
  const left = 3 - Object.keys(open).length;

  const dig = (i: number) => {
    if (open[i] !== undefined || left <= 0) return;
    const txt = run((x) => {
      const t = applyPrize(x, prizes[i]);
      if (left - 1 === 0) raidDone(x);
      return t;
    });
    setOpen({ ...open, [i]: txt });
  };

  return (
    <Shell>
      <H>Saque no tesouro</H>
      <Mute>Cave {left > 0 ? `${left} buraco(s)` : 'mais nada: acabou!'} e leve o que achar.</Mute>
      <View style={st.grid}>
        {prizes.map((_, i) => (
          <Pressable key={i} style={st.hole} onPress={() => dig(i)}>
            <Text style={{ fontSize: 26 }}>{open[i] === undefined ? '🕳️' : prizes[i].c ? '🪙' : prizes[i].g ? '💎' : '🪨'}</Text>
            {open[i] !== undefined && <Text style={st.holeT}>{open[i]}</Text>}
          </Pressable>
        ))}
      </View>
      {left <= 0 && <Btn label="Fechar" onPress={closeModal} />}
    </Shell>
  );
}

export function InfoModal({ title, body }: { title: string; body: string }) {
  const { closeModal } = useCtx();
  return (
    <Shell>
      <H>{title}</H>
      <Text style={{ color: C.ink, fontSize: 15, lineHeight: 21 }}>{body}</Text>
      <Btn label="Entendi" onPress={closeModal} />
    </Shell>
  );
}

const st = StyleSheet.create({
  dim: { flex: 1, backgroundColor: '#000a', justifyContent: 'center', padding: 20 },
  box: { backgroundColor: C.panel, borderRadius: 18, padding: 18, gap: 12, borderWidth: 1, borderColor: C.line },
  row: { flexDirection: 'row', gap: 10, justifyContent: 'center' },
  tile: { flex: 1, backgroundColor: C.panel2, borderRadius: 14, paddingVertical: 14, alignItems: 'center', gap: 4 },
  res: { color: C.gold, fontSize: 16, fontWeight: '800', textAlign: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center' },
  hole: { width: '30%', aspectRatio: 1, backgroundColor: C.panel2, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  holeT: { color: C.gold, fontSize: 11, fontWeight: '800', textAlign: 'center' },
});
