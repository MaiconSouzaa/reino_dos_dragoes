import React, { useRef, useState } from 'react';
import { Animated, Modal as RNModal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useCtx } from '../ctx';
import { makeAttack, resolveAttack, makeRaid, applyPrize, raidDone, world, BN, Prize, PETS, WORLDS } from '../game';
import { Btn, C, H, Mute } from '../ui';
import VillageScene, { Icon, Pet, Strike } from '../Art';
const Dragon = ({ size }: { size: number }) => <Icon name="dragon" size={size} color="#8a1f1f" />;
import { play } from '../sfx';

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <RNModal transparent animationType="fade" visible onRequestClose={() => {}}>
      <View style={st.dim}><View style={st.box}>{children}</View></View>
    </RNModal>
  );
}

const myPet = (active: string | null) => active ?? 'raposa';

// Ataque: a vila do rival aparece na tela e o seu bicho corre até o prédio escolhido
export function AttackModal() {
  const { g, run, closeModal } = useCtx();
  const [a] = useState(() => makeAttack(g));
  const [res, setRes] = useState('');
  const [strike, setStrike] = useState<Strike | null>(null);
  const busy = useRef(false);
  const rivalLevels = useState(() => [0, 1, 2, 3, 4].map(() => 1 + Math.floor(Math.random() * 5)))[0];
  const rivalWorld = (g.lvl + 1) % WORLDS.length;

  const hit = (i: number) => {
    if (busy.current || res) return;
    busy.current = true;
    setStrike({
      key: Date.now(), target: i, pet: myPet(g.active), from: 'left',
      onDone: () => { play('hit'); setRes(run((x) => resolveAttack(x, a))); },
    });
  };

  return (
    <Shell>
      <View style={st.head}>
        <Pet id={PETS[a.rival.length % PETS.length].id} size={38} />
        <Text style={st.headT}>Vila de {a.rival}</Text>
        {!!g.revenge && !res && <View style={st.rev}><Text style={st.revT}>VINGANÇA x2</Text></View>}
      </View>
      <View style={st.ribbon}><Text style={st.ribbonT}>GANHO X{g.bet}</Text></View>
      <Mute>{res ? '' : 'Toque em um alvo vermelho para o seu bicho atacar.'}</Mute>
      <VillageScene world={rivalWorld} levels={rivalLevels} marks={a.picks} strike={strike}
        onPick={(i) => (a.picks.includes(i) ? hit(i) : undefined)} />
      {!!res && <Text style={st.res}>{res}</Text>}
      {!!res && <Btn label="Fechar" onPress={closeModal} />}
    </Shell>
  );
}

// Saque: o bicho cava e os buracos revelam o tesouro
export function RaidModal() {
  const { g, run, closeModal } = useCtx();
  const [prizes] = useState<Prize[]>(() => makeRaid(g));
  const [open, setOpen] = useState<Record<number, string>>({});
  const left = 3 - Object.keys(open).length;
  const hop = useRef(new Animated.Value(0)).current;

  const dig = (i: number) => {
    if (open[i] !== undefined || left <= 0) return;
    Animated.sequence([
      Animated.timing(hop, { toValue: -22, duration: 110, useNativeDriver: true }),
      Animated.timing(hop, { toValue: 0, duration: 110, useNativeDriver: true }),
    ]).start();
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
      <Animated.View style={{ alignItems: 'flex-end', flexDirection: 'row', justifyContent: 'center', transform: [{ translateY: hop }] }}>
        <Pet id={myPet(g.active)} size={64} />
        {!!g.active2 && <Pet id={g.active2} size={56} />}
      </Animated.View>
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

// Invasão: enquanto o jogador estava fora, um bicho rival entrou na vila dele
export function InvasionModal({ body }: { body: string }) {
  const { g, closeModal } = useCtx();
  const [strike, setStrike] = useState<Strike | null>(null);
  const fly = useRef(new Animated.Value(0)).current;
  const flash = useRef(new Animated.Value(0)).current;
  React.useEffect(() => {
    play('alarm');
    Animated.loop(Animated.sequence([
      Animated.timing(flash, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(flash, { toValue: 0, duration: 500, useNativeDriver: true }),
    ])).start();
    Animated.timing(fly, { toValue: 1, duration: 3600, useNativeDriver: true }).start();
    const targets = [0, 1, 2, 3, 4].sort(() => Math.random() - 0.5).slice(0, 3);
    const launch = (n: number) => {
      if (n >= targets.length) return;
      setStrike({
        key: Date.now() + n, target: targets[n], fire: true,
        pet: PETS[Math.floor(Math.random() * PETS.length)].id, from: n % 2 ? 'left' : 'right',
        onDone: () => { play('hit'); setTimeout(() => launch(n + 1), 250); },
      });
    };
    const t = setTimeout(() => launch(0), 900);
    return () => clearTimeout(t);
  }, []);
  return (
    <Shell>
      <H>Invasão na sua vila!</H>
      <View>
        <VillageScene world={g.lvl % WORLDS.length} levels={g.b} strike={strike} />
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: '#ff1a00', borderRadius: 16, opacity: flash.interpolate({ inputRange: [0, 1], outputRange: [0, 0.16] }) }]} />
        <Animated.View pointerEvents="none" style={{ position: 'absolute', top: 6, left: 0, transform: [{ translateX: fly.interpolate({ inputRange: [0, 1], outputRange: [360, -90] }) }, { translateY: fly.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, 14, 0] }) }, { rotate: '-8deg' }] }}>
          <Dragon size={64} />
        </Animated.View>
      </View>
      <Text style={{ color: C.ink, fontSize: 15, lineHeight: 21 }}>{body}</Text>
      <Btn label="Entendi" onPress={closeModal} />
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
  dim: { flex: 1, backgroundColor: '#000a', justifyContent: 'center', padding: 14 },
  box: { backgroundColor: C.panel, borderRadius: 18, padding: 14, gap: 12, borderWidth: 1, borderColor: C.line },
  head: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  headT: { flex: 1, color: C.ink, fontSize: 18, fontWeight: '900' },
  rev: { backgroundColor: '#4cc24a', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6, borderWidth: 2, borderColor: '#d7ffd4' },
  revT: { color: '#06240a', fontWeight: '900', fontSize: 12 },
  ribbon: { alignSelf: 'center', backgroundColor: '#e5483b', paddingHorizontal: 26, paddingVertical: 4, borderRadius: 4, borderWidth: 2, borderColor: '#ffb4a8' },
  ribbonT: { color: '#fff', fontWeight: '900', fontSize: 18, letterSpacing: 1 },
  res: { color: C.gold, fontSize: 16, fontWeight: '800', textAlign: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center' },
  hole: { width: '30%', aspectRatio: 1, backgroundColor: C.panel2, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  holeT: { color: C.gold, fontSize: 11, fontWeight: '800', textAlign: 'center' },
});
