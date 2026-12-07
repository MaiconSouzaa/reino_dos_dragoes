import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, Dimensions, Easing, StyleSheet, Text } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { Icon } from './Art';
import { dragonFlyBody, dragonFlyWing } from './art';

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

// Dragões completos sobrevoando a tela, batendo as asas
const FLY = [
  { c: '#ff5a1f', size: 120, top: 0.14, dur: 12000, delay: 0, dir: 1 },
  { c: '#5cc8ff', size: 84, top: 0.34, dur: 16000, delay: 5000, dir: -1 },
  { c: '#c06bd1', size: 100, top: 0.52, dur: 14000, delay: 9000, dir: 1 },
];
function Flyer({ c, size, top, dur, delay, dir }: typeof FLY[number]) {
  const x = useRef(new Animated.Value(0)).current;
  const flap = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.loop(Animated.sequence([
      Animated.timing(flap, { toValue: 1, duration: 340, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      Animated.timing(flap, { toValue: 0, duration: 340, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
    ])).start();
    const go = () => { x.setValue(0); Animated.timing(x, { toValue: 1, duration: dur, easing: Easing.linear, useNativeDriver: true }).start(go); };
    const t = setTimeout(go, delay);
    return () => clearTimeout(t);
  }, []);
  const from = dir > 0 ? -size - 10 : W + 10, to = dir > 0 ? W + 10 : -size - 10;
  const ws = size * 0.8, wl = (88 / 200) * size - ws / 2, wt = 0.46 * (size / 2) - ws / 2;
  const wing = (far: boolean) => (
    <Animated.View style={{ position: 'absolute', left: wl + (far ? -4 : 0), top: wt, width: ws, height: ws, opacity: far ? 0.7 : 1,
      transform: [{ rotate: flap.interpolate({ inputRange: [0, 1], outputRange: far ? ['-8deg', '34deg'] : ['-30deg', '18deg'] }) }] }}>
      <SvgXml xml={dragonFlyWing(far ? shade2(c) : c)} width={ws} height={ws} />
    </Animated.View>
  );
  return (
    <Animated.View pointerEvents="none" style={{
      position: 'absolute', top: H * top, left: 0, width: size, height: size / 2, opacity: 0.95,
      transform: [
        { translateX: x.interpolate({ inputRange: [0, 1], outputRange: [from, to] }) },
        { translateY: x.interpolate({ inputRange: [0, 0.25, 0.5, 0.75, 1], outputRange: [0, -16, 0, 16, 0] }) },
        { scaleX: dir > 0 ? 1 : -1 },
      ],
    }}>
      {wing(true)}
      <SvgXml xml={dragonFlyBody(c)} width={size} height={size / 2} />
      {wing(false)}
    </Animated.View>
  );
}
const shade2 = (c: string) => {
  const n = parseInt(c.slice(1), 16), f = (v: number) => Math.round(v * 0.7).toString(16).padStart(2, '0');
  return '#' + f((n >> 16) & 255) + f((n >> 8) & 255) + f(n & 255);
};
export function FlyingDragons() {
  return <>{FLY.map((f, i) => <Flyer key={i} {...f} />)}</>;
}
