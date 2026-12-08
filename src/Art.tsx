import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, LayoutChangeEvent, Pressable, View } from 'react-native';
import { Text } from './tx';
import { SvgXml } from 'react-native-svg';
import { dragonFullSvg, buildingSvg, crosshairSvg, fireSvg, iconSvg, petSvg, sceneSvg } from './art';

export function Icon({ name, size = 40, color }: { name: string; size?: number; color?: string }) {
  return <SvgXml xml={iconSvg(name, color)} width={size} height={size} />;
}

// Dragão inteiro (corpo, asa, pernas e cauda) com respiração suave
export function DragonFull({ color, size = 80, flip = false, fire = false }: { color: string; size?: number; flip?: boolean; fire?: boolean }) {
  const b = useRef(new Animated.Value(0)).current;
  useEffect(() => { Animated.loop(Animated.sequence([
    Animated.timing(b, { toValue: 1, duration: 1500, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
    Animated.timing(b, { toValue: 0, duration: 1500, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
  ])).start(); }, []);
  return (
    <Animated.View style={{ transform: [{ scaleX: flip ? -1 : 1 }, { translateY: b.interpolate({ inputRange: [0, 1], outputRange: [0, -3] }) }, { scaleY: b.interpolate({ inputRange: [0, 1], outputRange: [1, 1.025] }) }] }}>
      <SvgXml xml={dragonFullSvg(color, fire)} width={size * 1.36} height={size} />
    </Animated.View>
  );
}

export function Scene({ world, height = 120 }: { world: number; height?: number }) {
  return <SvgXml xml={sceneSvg(world)} width="100%" height={height} preserveAspectRatio="xMidYMid slice" />;
}

export function Pet({ id, size = 44 }: { id: string; size?: number }) {
  return <SvgXml xml={petSvg(id)} width={size} height={size} />;
}

export type Strike = { key: number; target: number; pet: string; from: 'left' | 'right'; fire?: boolean; onDone?: () => void };

function Flame({ size }: { size: number }) {
  const f = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.loop(Animated.sequence([
      Animated.timing(f, { toValue: 1, duration: 260, useNativeDriver: true }),
      Animated.timing(f, { toValue: 0, duration: 340, useNativeDriver: true }),
    ])).start();
  }, []);
  return (
    <Animated.View pointerEvents="none" style={{ opacity: f.interpolate({ inputRange: [0, 1], outputRange: [0.85, 1] }), transform: [{ translateY: f.interpolate({ inputRange: [0, 1], outputRange: [0, -4] }) }, { scaleY: f.interpolate({ inputRange: [0, 1], outputRange: [0.92, 1.12] }) }] }}>
      <SvgXml xml={fireSvg} width={size} height={size} />
    </Animated.View>
  );
}
export type Label = { price: string; stars: number; ok: boolean; maxed: boolean };

// A vila desenhada como cenário. Com "labels" mostra preço, estrelas e martelo em cada prédio.
// Quando chega um "strike", o bicho corre até o prédio e o ataca.
export default function VillageScene({
  world, levels, onPick, marks, strike, labels, height = 230,
}: {
  world: number; levels: number[]; onPick?: (i: number) => void; marks?: number[]; strike?: Strike | null;
  labels?: Label[]; height?: number;
}) {
  const [w, setW] = useState(0);
  const slot = w / 5;
  const sz = Math.min(slot * 1.02, 96);
  const run = useRef(new Animated.Value(0)).current;
  const hop = useRef(new Animated.Value(0)).current;
  const shake = useRef(new Animated.Value(0)).current;
  const [hit, setHit] = useState(-1);
  const [puff, setPuff] = useState(false);
  const [running, setRunning] = useState<Strike | null>(null);
  const [burned, setBurned] = useState<number[]>([]);
  const stagger = labels ? height * 0.17 : 6;
  const sway = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.loop(Animated.sequence([
      Animated.timing(sway, { toValue: 1, duration: 5200, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      Animated.timing(sway, { toValue: 0, duration: 5200, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
    ])).start();
  }, []);

  useEffect(() => {
    if (!strike || !w) return;
    const s = strike;
    setRunning(s); setHit(-1); setPuff(false);
    const from = s.from === 'left' ? -50 : w + 10;
    const to = s.target * slot + slot / 2 - 22 + (s.from === 'left' ? -18 : 18);
    run.setValue(from); hop.setValue(0); shake.setValue(0);
    const bounce = Animated.loop(
      Animated.sequence([
        Animated.timing(hop, { toValue: -12, duration: 130, useNativeDriver: true }),
        Animated.timing(hop, { toValue: 0, duration: 130, useNativeDriver: true }),
      ]),
    );
    bounce.start();
    Animated.timing(run, { toValue: to, duration: 900, easing: Easing.out(Easing.quad), useNativeDriver: true }).start(() => {
      bounce.stop(); hop.setValue(0);
      setHit(s.target); setPuff(true);
      if (s.fire) setBurned((b) => (b.includes(s.target) ? b : [...b, s.target]));
      Animated.sequence([
        Animated.timing(shake, { toValue: 7, duration: 60, useNativeDriver: true }),
        Animated.timing(shake, { toValue: -7, duration: 60, useNativeDriver: true }),
        Animated.timing(shake, { toValue: 5, duration: 60, useNativeDriver: true }),
        Animated.timing(shake, { toValue: -5, duration: 60, useNativeDriver: true }),
        Animated.timing(shake, { toValue: 0, duration: 60, useNativeDriver: true }),
      ]).start(() => {
        setPuff(false); setHit(-1);
        Animated.timing(run, { toValue: s.from === 'left' ? -60 : w + 20, duration: 600, useNativeDriver: true }).start(() => {
          setRunning(null); s.onDone?.();
        });
      });
    });
  }, [strike?.key, w]);

  return (
    <View style={{ height, borderRadius: 16, overflow: 'hidden' }} onLayout={(e: LayoutChangeEvent) => setW(e.nativeEvent.layout.width)}>
      <Animated.View style={{ position: 'absolute', left: -14, right: -14, top: 0, transform: [{ translateX: sway.interpolate({ inputRange: [0, 1], outputRange: [-9, 9] }) }, { scale: 1.06 }] }}><Scene world={world} height={height} /></Animated.View>
      {w > 0 && levels.map((lv, i) => (
        <Pressable
          key={i}
          disabled={!onPick}
          onPress={() => onPick?.(i)}
          style={{ position: 'absolute', left: i * slot + (slot - sz) / 2, bottom: 12 + (i % 2) * stagger, width: sz, height: sz }}
        >
          <Animated.View style={hit === i ? { transform: [{ translateX: shake }] } : undefined}>
            <View style={burned.includes(i) ? { opacity: 0.72 } : undefined}>
              <SvgXml xml={buildingSvg(i, world, lv)} width={sz} height={sz} />
            </View>
          </Animated.View>
          {burned.includes(i) && (
            <View pointerEvents="none" style={{ position: 'absolute', left: sz * 0.12, bottom: sz * 0.12, width: sz * 0.76 }}>
              <Flame size={sz * 0.76} />
              <Text style={{ position: 'absolute', top: -sz * 0.35, alignSelf: 'center', fontSize: sz * 0.36, opacity: 0.55 }}>💨</Text>
            </View>
          )}
          {labels && labels[i] && (
            <View style={{ position: 'absolute', top: -46, left: -8, right: -8, alignItems: 'center' }} pointerEvents="none">
              <View style={{ backgroundColor: '#f4e3c3', borderRadius: 8, paddingHorizontal: 6, paddingVertical: 2, borderWidth: 1, borderColor: '#b88a52', alignItems: 'center' }}>
                <Text style={{ color: '#5a3a14', fontWeight: '800', fontSize: 11 }}>{labels[i].maxed ? 'MÁXIMO' : '🪙 ' + labels[i].price}</Text>
                <Text style={{ color: '#e0a21a', fontSize: 10, letterSpacing: 1 }}>{'★'.repeat(labels[i].stars)}<Text style={{ color: '#9a8a70' }}>{'★'.repeat(5 - labels[i].stars)}</Text></Text>
              </View>
              {!labels[i].maxed && (
                <View style={{ marginTop: 2, width: 26, height: 26, borderRadius: 13, backgroundColor: labels[i].ok ? '#4cc24a' : '#7d8890', borderWidth: 2, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: 13 }}>🔨</Text>
                </View>
              )}
            </View>
          )}
          {marks?.includes(i) && !running && (
            <View style={{ position: 'absolute', top: sz * 0.15, alignSelf: 'center' }}><SvgXml xml={crosshairSvg} width={46} height={46} /></View>
          )}
          {hit === i && puff && <Text style={{ position: 'absolute', top: 4, alignSelf: 'center', fontSize: 38 }}>💥</Text>}
        </Pressable>
      ))}
      {running && (
        <Animated.View style={{ position: 'absolute', bottom: 16, left: 0, transform: [{ translateX: run }, { translateY: hop }, { scaleX: running.from === 'left' ? 1 : -1 }] }}>
          <Pet id={running.pet} size={running.fire ? 58 : 46} />
        </Animated.View>
      )}
    </View>
  );
}

const CARD_PET: Record<string, string> = { b1: 'raposa', b2: 'lobo', b3: 'coruja', b4: 'urso', b5: 'tigre', b6: 'leao', b7: 'panda', b8: 'filhote' };
const CARD_DRAGON: Record<string, string> = { d1: '#ff7a3c', d2: '#5cc8ff', d3: '#6fd36a', d4: '#c06bd1', d5: '#ffd24a' };
const CARD_WORLD: Record<string, number> = { m1: 1, m2: 2, m3: 3, m4: 4 };
const CARD_EMOJI: Record<string, { e: string; bg: string }> = {
  r1: { e: '👑', bg: '#7a5a10' }, r2: { e: '🗡️', bg: '#4a5a6a' }, r3: { e: '🏆', bg: '#8a5a10' }, r4: { e: '🗺️', bg: '#6a4a2a' }, r5: { e: '🔮', bg: '#4a2a7a' }, r6: { e: '📖', bg: '#5a2a2a' },
  k1: { e: '🌳', bg: '#2a6a3a' }, k2: { e: '🏝️', bg: '#1a7a7a' }, k3: { e: '💀', bg: '#3a2a4a' }, k4: { e: '🏰', bg: '#4a5a8a' }, k5: { e: '🌈', bg: '#5a4aa0' },
  e1: { e: '🔥', bg: '#a8381a' }, e2: { e: '💧', bg: '#1a5aa8' }, e3: { e: '🌍', bg: '#5a4a2a' }, e4: { e: '🌪️', bg: '#5a7a9a' }, e5: { e: '✨', bg: '#a89a3a' }, e6: { e: '🌑', bg: '#2a1a3a' },
  x1: { e: '🎅', bg: '#a81a1a' }, x2: { e: '🦌', bg: '#7a4a2a' }, x3: { e: '⛄', bg: '#4a7aa8' }, x4: { e: '🎁', bg: '#1a7a3a' }, x5: { e: '🔔', bg: '#a8801a' }, x6: { e: '🎄', bg: '#1a6a2a' },
  h1: { e: '⚔️', bg: '#5a5a6a' }, h2: { e: '🏹', bg: '#3a6a3a' }, h3: { e: '🧙', bg: '#5a2a8a' }, h4: { e: '🛡️', bg: '#2a4a8a' }, h5: { e: '🗡️', bg: '#3a3a4a' }, h6: { e: '🧝', bg: '#2a7a5a' },
  c1: { e: '🦅', bg: '#a8481a' }, c2: { e: '🐍', bg: '#2a6a2a' }, c3: { e: '🦄', bg: '#8a4a9a' }, c4: { e: '🐙', bg: '#2a4a8a' }, c5: { e: '🗿', bg: '#5a5a5a' },
};

export function CardArt({ id, size = 56 }: { id: string; size?: number }) {
  if (CARD_PET[id]) return <Pet id={CARD_PET[id]} size={size} />;
  if (CARD_DRAGON[id]) return <DragonFull size={size} color={CARD_DRAGON[id]} />;
  const em = CARD_EMOJI[id];
  if (em) return <View style={{ width: size, height: size * 0.9, borderRadius: 10, backgroundColor: em.bg, borderWidth: 2, borderColor: '#f3bf4b', alignItems: 'center', justifyContent: 'center' }}><Text style={{ fontSize: size * 0.55 }}>{em.e}</Text></View>;
  return (
    <View style={{ width: size, height: size * 0.78, borderRadius: 8, overflow: 'hidden' }}>
      <Scene world={CARD_WORLD[id] ?? 0} height={size * 0.78} />
    </View>
  );
}
