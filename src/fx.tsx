import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, Dimensions, Easing, StyleSheet, Text } from 'react-native';
import { Icon } from './Art';

const { height: H } = Dimensions.get('window');
const W = Math.min(Dimensions.get('window').width, 520);

function Coin({ i }: { i: number }) {
  const v = useRef(new Animated.Value(0)).current;
  const x = useMemo(() => ((i * 61 + 13) % 100) / 100 * (W - 36), [i]);
  const size = 24 + (i % 3) * 6;
  useEffect(() => {
    Animated.timing(v, { toValue: 1, duration: 1100 + (i % 6) * 160, delay: (i * 55) % 500, easing: Easing.in(Easing.quad), useNativeDriver: true }).start();
  }, []);
  return (
    <Animated.View pointerEvents="none" style={{
      position: 'absolute', left: x, top: -40,
      opacity: v.interpolate({ inputRange: [0, 0.05, 0.9, 1], outputRange: [0, 1, 1, 0] }),
      transform: [
        { translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, H * 0.8] }) },
        { rotate: v.interpolate({ inputRange: [0, 1], outputRange: ['0deg', i % 2 ? '300deg' : '-300deg'] }) },
      ],
    }}>
      <Icon name="coin" size={size} />
    </Animated.View>
  );
}

// Chuva de moedas por cima da tela. Use com uma "key" nova para repetir.
export function CoinRain({ count = 20 }: { count?: number }) {
  return <>{Array.from({ length: count }, (_, i) => <Coin key={i} i={i} />)}</>;
}

// Texto que sobe e some (ex.: "+1.200")
export function FloatText({ text }: { text: string }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => { Animated.timing(v, { toValue: 1, duration: 1100, easing: Easing.out(Easing.quad), useNativeDriver: true }).start(); }, []);
  return (
    <Animated.Text pointerEvents="none" style={[st.float, {
      opacity: v.interpolate({ inputRange: [0, 0.15, 0.8, 1], outputRange: [0, 1, 1, 0] }),
      transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, -34] }) }, { scale: v.interpolate({ inputRange: [0, 0.2, 1], outputRange: [0.7, 1.15, 1] }) }],
    }]}>{text}</Animated.Text>
  );
}

// Faixa grande de comemoração (ex.: "JACKPOT!")
export function Banner({ text }: { text: string }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.sequence([
      Animated.spring(v, { toValue: 1, friction: 4, tension: 120, useNativeDriver: true }),
      Animated.delay(900),
      Animated.timing(v, { toValue: 2, duration: 300, useNativeDriver: true }),
    ]).start();
  }, []);
  return (
    <Animated.View pointerEvents="none" style={[st.banner, {
      opacity: v.interpolate({ inputRange: [0, 0.3, 1, 2], outputRange: [0, 1, 1, 0] }),
      transform: [{ scale: v.interpolate({ inputRange: [0, 1, 2], outputRange: [0.3, 1, 1.3] }) }, { rotate: '-4deg' }],
    }]}>
      <Text style={st.bannerT}>{text}</Text>
    </Animated.View>
  );
}

const st = StyleSheet.create({
  float: { position: 'absolute', color: '#ffe27a', fontSize: 20, fontWeight: '900', textShadowColor: '#000', textShadowRadius: 4 },
  banner: { position: 'absolute', alignSelf: 'center', top: '34%', backgroundColor: '#e5483b', paddingHorizontal: 22, paddingVertical: 10, borderRadius: 12, borderWidth: 3, borderColor: '#ffe27a', elevation: 10, zIndex: 20 },
  bannerT: { color: '#fff', fontSize: 24, fontWeight: '900', letterSpacing: 1, textShadowColor: '#7a1a12', textShadowRadius: 4 },
});

// Dragões sobrevoando a tela, de um lado ao outro, em alturas e velocidades diferentes
const FLY = [
  { c: '#ff5a1f', size: 46, top: 0.16, dur: 11000, delay: 0, dir: 1 },
  { c: '#5cc8ff', size: 34, top: 0.36, dur: 15000, delay: 4000, dir: -1 },
  { c: '#c06bd1', size: 40, top: 0.55, dur: 13000, delay: 8000, dir: 1 },
];
function Flyer({ c, size, top, dur, delay, dir }: typeof FLY[number]) {
  const x = useRef(new Animated.Value(0)).current;
  const flap = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.loop(Animated.sequence([
      Animated.timing(flap, { toValue: 1, duration: 260, useNativeDriver: true }),
      Animated.timing(flap, { toValue: 0, duration: 260, useNativeDriver: true }),
    ])).start();
    const go = () => { x.setValue(0); Animated.timing(x, { toValue: 1, duration: dur, easing: Easing.linear, useNativeDriver: true }).start(go); };
    const t = setTimeout(go, delay);
    return () => clearTimeout(t);
  }, []);
  const from = dir > 0 ? -size - 10 : W + 10, to = dir > 0 ? W + 10 : -size - 10;
  return (
    <Animated.View pointerEvents="none" style={{
      position: 'absolute', top: H * top, left: 0, opacity: 0.9,
      transform: [
        { translateX: x.interpolate({ inputRange: [0, 1], outputRange: [from, to] }) },
        { translateY: x.interpolate({ inputRange: [0, 0.25, 0.5, 0.75, 1], outputRange: [0, -18, 0, 18, 0] }) },
        { rotate: dir > 0 ? '8deg' : '-8deg' },
        { scaleY: flap.interpolate({ inputRange: [0, 1], outputRange: [1, 0.88] }) },
      ],
    }}>
      <Icon name="dragon" size={size} color={c} />
    </Animated.View>
  );
}
export function FlyingDragons() {
  return <>{FLY.map((f, i) => <Flyer key={i} {...f} />)}</>;
}
