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
