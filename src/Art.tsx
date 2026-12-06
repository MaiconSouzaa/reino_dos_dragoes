import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, LayoutChangeEvent, Pressable, Text, View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { buildingSvg, iconSvg, petSvg, sceneSvg } from './art';

export function Icon({ name, size = 40, color }: { name: string; size?: number; color?: string }) {
  return <SvgXml xml={iconSvg(name, color)} width={size} height={size} />;
}

export function Scene({ world, height = 120 }: { world: number; height?: number }) {
  return <SvgXml xml={sceneSvg(world)} width="100%" height={height} preserveAspectRatio="xMidYMid slice" />;
}

export function Pet({ id, size = 44 }: { id: string; size?: number }) {
  return <SvgXml xml={petSvg(id)} width={size} height={size} />;
}

export type Strike = { key: number; target: number; pet: string; from: 'left' | 'right'; onDone?: () => void };

const H = 230;

// A vila desenhada como cenário. Quando chega um "strike", o bicho corre até o prédio e o ataca.
export default function VillageScene({
  world, levels, onPick, marks, strike,
}: {
  world: number; levels: number[]; onPick?: (i: number) => void; marks?: number[]; strike?: Strike | null;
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
    <View style={{ height: H, borderRadius: 16, overflow: 'hidden' }} onLayout={(e: LayoutChangeEvent) => setW(e.nativeEvent.layout.width)}>
      <View style={{ position: 'absolute', left: 0, right: 0, top: 0 }}><Scene world={world} height={H} /></View>
      {w > 0 && levels.map((lv, i) => (
        <Pressable
          key={i}
          disabled={!onPick}
          onPress={() => onPick?.(i)}
          style={{ position: 'absolute', left: i * slot + (slot - sz) / 2, bottom: 12 + (i % 2) * 6, width: sz, height: sz }}
        >
          <Animated.View style={hit === i ? { transform: [{ translateX: shake }] } : undefined}>
            <SvgXml xml={buildingSvg(i, world, lv)} width={sz} height={sz} />
          </Animated.View>
          {marks?.includes(i) && !running && <Text style={{ position: 'absolute', top: -14, alignSelf: 'center', fontSize: 22 }}>🎯</Text>}
          {hit === i && puff && <Text style={{ position: 'absolute', top: 4, alignSelf: 'center', fontSize: 38 }}>💥</Text>}
        </Pressable>
      ))}
      {running && (
        <Animated.View style={{ position: 'absolute', bottom: 16, left: 0, transform: [{ translateX: run }, { translateY: hop }, { scaleX: running.from === 'left' ? 1 : -1 }] }}>
          <Pet id={running.pet} size={46} />
        </Animated.View>
      )}
    </View>
  );
}

const CARD_PET: Record<string, string> = { b1: 'raposa', b2: 'lobo', b3: 'coruja', b4: 'urso' };
const CARD_DRAGON: Record<string, string> = { d1: '#ff7a3c', d2: '#5cc8ff', d3: '#6fd36a', d4: '#c06bd1' };
const CARD_WORLD: Record<string, number> = { m1: 1, m2: 2, m3: 3, m4: 4 };

export function CardArt({ id, size = 56 }: { id: string; size?: number }) {
  if (CARD_PET[id]) return <Pet id={CARD_PET[id]} size={size} />;
  if (CARD_DRAGON[id]) return <Icon name="dragon" size={size} color={CARD_DRAGON[id]} />;
  return (
    <View style={{ width: size, height: size * 0.78, borderRadius: 8, overflow: 'hidden' }}>
      <Scene world={CARD_WORLD[id] ?? 0} height={size * 0.78} />
    </View>
  );
}
