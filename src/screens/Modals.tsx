import React, { useRef, useState } from 'react';
import { Animated, Easing, Modal as RNModal, Pressable, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { useCtx } from '../ctx';
import { makeAttack, resolveAttack, makeRaid, applyPrize, raidDone, world, BN, Prize, PETS, WORLDS, wIdx } from '../game';
import { Btn, C, H, Mute } from '../ui';
import VillageScene, { Icon, Pet, Strike } from '../Art';
import { SvgXml } from 'react-native-svg';
import { sunburstSvg } from '../art';
import { Burst, CoinRain } from '../fx';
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
  const rivalWorld = wIdx(g.lvl + 1);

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
        <VillageScene world={wIdx(g.lvl)} levels={g.b} strike={strike} />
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

const CHEST = ['📦', '🎁', '🧰', '🔮', '🐲', '🎄'];
const CHEST_COL = ['#d9a05b', '#cfe0ee', '#ffd36a', '#c58bff', '#ff6a2a', '#4aff7a'];
const CHEST_FX: string[][] = [['🪙', '✨'], ['🪙', '🎁', '⭐'], ['🪙', '💎', '⭐', '🃏'], ['🔮', '✨', '💎', '🃏'], ['🔥', '🐲', '🥚', '💎', '⭐'], ['❄️', '🎁', '🎄', '⭐', '🔔']];
// Abertura de baú: o baú treme, explode em luz e os prêmios saltam um a um
export function ChestModal({ title, items, tier }: { title: string; items: string[]; tier: number }) {
  const { closeModal } = useCtx();
  const shake = useRef(new Animated.Value(0)).current;
  const burst = useRef(new Animated.Value(0)).current;
  const spin = useRef(new Animated.Value(0)).current;
  const [stage, setStage] = useState(0);
  const [shown, setShown] = useState(0);
  const pops = useRef(items.map(() => new Animated.Value(0))).current;

  React.useEffect(() => {
    Animated.loop(Animated.timing(spin, { toValue: 1, duration: 9000, useNativeDriver: true, easing: Easing.linear })).start();
    Animated.loop(Animated.sequence([
      Animated.timing(shake, { toValue: 1, duration: 70, useNativeDriver: true }),
      Animated.timing(shake, { toValue: -1, duration: 70, useNativeDriver: true }),
    ]), { iterations: 9 }).start(() => {
      shake.setValue(0); setStage(1); play('jackpot');
      Animated.spring(burst, { toValue: 1, friction: 4, tension: 70, useNativeDriver: true }).start();
      items.forEach((_, i) => setTimeout(() => {
        setShown(i + 1); play(i % 2 ? 'win' : 'coin');
        Animated.spring(pops[i], { toValue: 1, friction: 5, tension: 90, useNativeDriver: true }).start();
      }, 500 + i * 380));
    });
    play('spin');
  }, []);

  return (
    <Shell>
      <H>{title}</H>
      <View style={{ height: 190, alignItems: 'center', justifyContent: 'center' }}>
        {stage >= 1 && (
          <Animated.View style={{ position: 'absolute', opacity: burst, transform: [{ scale: burst.interpolate({ inputRange: [0, 1], outputRange: [0.3, 1.5] }) }, { rotate: spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) }] }}>
            <SvgXml xml={sunburstSvg(CHEST_COL[tier] ?? '#ffd36a')} width={230} height={230} />
          </Animated.View>
        )}
        <Animated.Text style={{ fontSize: 84, transform: [{ rotate: shake.interpolate({ inputRange: [-1, 1], outputRange: ['-9deg', '9deg'] }) }, { scale: burst.interpolate({ inputRange: [0, 1], outputRange: [1, 1.25] }) }] }}>
          {stage === 0 ? CHEST[tier] ?? '🎁' : '✨'}
        </Animated.Text>
        {stage >= 1 && <Burst k={1} emojis={CHEST_FX[tier] ?? CHEST_FX[0]} n={18 + tier * 3} radius={150} />}
        {stage >= 1 && tier >= 3 && <Burst k={2} emojis={['✨', '⭐']} n={14} radius={210} />}
      </View>
      {stage >= 1 && <CoinRain />}
      <View style={{ gap: 6 }}>
        {items.map((t, i) => (
          <Animated.View key={i} style={{ opacity: pops[i], transform: [{ scale: pops[i].interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] }) }, { translateX: pops[i].interpolate({ inputRange: [0, 1], outputRange: [i % 2 ? 40 : -40, 0] }) }], backgroundColor: t.startsWith('NOVO') ? '#6a46c9' : C.panel2, borderRadius: 10, paddingVertical: 6, paddingHorizontal: 10, borderWidth: 1, borderColor: t.startsWith('NOVO') ? '#c9b8ff' : C.line }}>
            <Text style={{ color: t.startsWith('NOVO') ? '#fff' : C.ink, fontWeight: '800', fontSize: 14 }}>{t}</Text>
          </Animated.View>
        ))}
      </View>
      {shown >= items.length && <Btn label="Pegar tudo" onPress={closeModal} />}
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
