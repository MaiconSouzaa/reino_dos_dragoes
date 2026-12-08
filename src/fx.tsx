import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, Dimensions, Easing, StyleSheet, View } from 'react-native';
import { Text } from './tx';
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
// Os dragões que você libertou ou chocou aparecem voando pela tela
export function FlyingDragons({ colors }: { colors?: string[] }) {
  return <>{FLY.map((f, i) => <Flyer key={i + (colors?.[i] ?? '')} {...f} c={colors?.[i] ?? f.c} />)}</>;
}

// ---------- Natal ----------
// Neve caindo sobre o jogo inteiro
function Flake({ i, em }: { i: number; em?: string[] }) {
  const v = useRef(new Animated.Value(0)).current;
  const x = useMemo(() => ((i * 47) % 100) / 100 * W, [i]);
  const size = 10 + (i % 4) * 5;
  useEffect(() => {
    const go = () => { v.setValue(0); Animated.timing(v, { toValue: 1, duration: 7000 + (i % 6) * 1500, delay: (i * 430) % 5000, easing: Easing.linear, useNativeDriver: true }).start(go); };
    go();
  }, []);
  return (
    <Animated.Text pointerEvents="none" style={{
      position: 'absolute', top: -30, left: x, fontSize: size, color: '#fff', opacity: 0.75,
      transform: [
        { translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, H + 40] }) },
        { translateX: v.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, 22, -10] }) },
      ],
    }}>{em ? em[i % em.length] : i % 3 ? '❄' : '•'}</Animated.Text>
  );
}
export function SnowFall({ em }: { em?: string[] }) {
  return <>{Array.from({ length: 22 }, (_, i) => <Flake key={i} i={i} em={em} />)}</>;
}

// Pisca-pisca de Natal no topo da tela
const BULB = ['#ff3b3b', '#2fd05a', '#ffd23a', '#4aa8ff'];
function Bulb({ i }: { i: number }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.loop(Animated.sequence([
      Animated.timing(v, { toValue: 1, duration: 500 + (i % 3) * 150, useNativeDriver: true }),
      Animated.timing(v, { toValue: 0, duration: 500 + (i % 3) * 150, useNativeDriver: true }),
    ])).start();
  }, []);
  return (
    <Animated.View style={{ width: 9, height: 12, borderRadius: 5, backgroundColor: BULB[i % 4], marginTop: i % 2 ? 3 : 0,
      opacity: v.interpolate({ inputRange: [0, 1], outputRange: [i % 2 ? 0.45 : 1, i % 2 ? 1 : 0.45] }) }} />
  );
}
export function Garland() {
  const n = Math.floor(W / 24);
  return (
    <View pointerEvents="none" style={{ height: 16, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'flex-start', borderTopWidth: 2, borderTopColor: '#1a3a22' }}>
      {Array.from({ length: n }, (_, i) => <Bulb key={i} i={i} />)}
    </View>
  );
}

// Explosão de emojis (para efeitos de chefe e de baús)
export function Burst({ k, emojis, n = 14, radius = 150 }: { k: number; emojis: string[]; n?: number; radius?: number }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    v.setValue(0);
    Animated.timing(v, { toValue: 1, duration: 1100, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  }, [k]);
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2 + (k % 7) * 0.3, r = radius * (0.6 + ((i * 37) % 10) / 20);
        return (
          <Animated.Text key={i} style={{
            position: 'absolute', fontSize: 22 + (i % 3) * 6, opacity: v.interpolate({ inputRange: [0, 0.1, 0.8, 1], outputRange: [0, 1, 1, 0] }),
            transform: [
              { translateX: v.interpolate({ inputRange: [0, 1], outputRange: [0, Math.cos(a) * r] }) },
              { translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, Math.sin(a) * r + 40] }) },
              { rotate: v.interpolate({ inputRange: [0, 1], outputRange: ['0deg', `${(i % 2 ? 1 : -1) * 240}deg`] }) },
              { scale: v.interpolate({ inputRange: [0, 0.2, 1], outputRange: [0.2, 1.2, 0.8] }) },
            ],
          }}>{emojis[i % emojis.length]}</Animated.Text>
        );
      })}
    </View>
  );
}

// ---------- Clima e hora do dia ----------
export function weatherNow(): { night: boolean; rain: boolean; storm: boolean; label: string } {
  const d = new Date(), h = d.getHours();
  const night = h >= 19 || h < 5;
  const seed = (d.getDate() * 7 + h) % 6;
  const rain = seed === 0 || seed === 3;
  const storm = rain && seed === 3;
  return { night, rain, storm, label: (night ? '🌙 Noite' : '☀️ Dia') + (storm ? ' · ⛈️ Tempestade' : rain ? ' · 🌧️ Chuva' : '') };
}
function Drop({ i, h }: { i: number; h: number }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const go = () => { v.setValue(0); Animated.timing(v, { toValue: 1, duration: 700 + (i % 4) * 150, delay: (i * 90) % 700, easing: Easing.linear, useNativeDriver: true }).start(go); };
    go();
  }, []);
  return (
    <Animated.View style={{ position: 'absolute', top: -14, left: `${(i * 37) % 100}%`, width: 2, height: 14, backgroundColor: '#bfe0ff', opacity: 0.6,
      transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, h + 20] }) }, { rotate: '12deg' }] }} />
  );
}
// Camada de clima sobre a vila: escurece à noite, chove e solta raios na tempestade
export function Weather({ height }: { height: number }) {
  const w = useMemo(() => weatherNow(), []);
  const bolt = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!w.storm) return;
    const t = setInterval(() => Animated.sequence([
      Animated.timing(bolt, { toValue: 0.7, duration: 60, useNativeDriver: true }),
      Animated.timing(bolt, { toValue: 0.15, duration: 70, useNativeDriver: true }),
      Animated.timing(bolt, { toValue: 0.5, duration: 50, useNativeDriver: true }),
      Animated.timing(bolt, { toValue: 0, duration: 350, useNativeDriver: true }),
    ]).start(), 4200);
    return () => clearInterval(t);
  }, []);
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { borderRadius: 16, overflow: 'hidden' }]}>
      {w.night && <View style={[StyleSheet.absoluteFill, { backgroundColor: '#0a1040', opacity: 0.38 }]} />}
      {w.rain && <View style={[StyleSheet.absoluteFill, { backgroundColor: '#1a2a3a', opacity: 0.18 }]} />}
      {w.rain && Array.from({ length: 26 }, (_, i) => <Drop key={i} i={i} h={height} />)}
      {w.storm && <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: '#e9e4ff', opacity: bolt }]} />}
    </View>
  );
}

// Modo Realista: luz do horário real (amanhecer, dia, entardecer, noite), vinheta de câmera e brilho de luz que se move.
export function Realism() {
  const [h, setH] = React.useState(new Date().getHours() + new Date().getMinutes() / 60);
  useEffect(() => { const t = setInterval(() => setH(new Date().getHours() + new Date().getMinutes() / 60), 60000); return () => clearInterval(t); }, []);
  const glow = useRef(new Animated.Value(0)).current;
  useEffect(() => { Animated.loop(Animated.sequence([
    Animated.timing(glow, { toValue: 1, duration: 6000, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
    Animated.timing(glow, { toValue: 0, duration: 6000, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
  ])).start(); }, []);
  const tint = h < 5 || h >= 21 ? ['#0a1440', 0.34] : h < 7 ? ['#ff9a5a', 0.14] : h < 17 ? ['#fff3c0', 0.04] : h < 19.5 ? ['#ff7a2a', 0.18] : ['#3a2a6a', 0.26];
  const xml = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><radialGradient id="v" cx="50%" cy="48%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient><linearGradient id="l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6d0" stop-opacity=".22"/><stop offset=".45" stop-color="#fff6d0" stop-opacity="0"/></linearGradient></defs><rect width="100" height="100" fill="url(#v)"/><rect width="100" height="100" fill="url(#l)"/></svg>`;
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <View style={[StyleSheet.absoluteFill, { backgroundColor: tint[0] as string, opacity: tint[1] as number }]} />
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: glow.interpolate({ inputRange: [0, 1], outputRange: [0.55, 1] }) }]}>
        <SvgXml xml={xml} width="100%" height="100%" preserveAspectRatio="none" />
      </Animated.View>
    </View>
  );
}

// Efeito de golpe por elemento: clarão colorido na tela + emojis do elemento voando
const EL_FX: Record<string, { c: string; em: string[] }> = {
  fogo: { c: '#ff6a1a', em: ['🔥', '💥', '🔥'] }, gelo: { c: '#6ad0ff', em: ['❄️', '🧊', '❄️'] }, terra: { c: '#7ad06a', em: ['🌿', '🪨', '🌿'] },
  raio: { c: '#ffe14a', em: ['⚡', '⚡', '✨'] }, sombra: { c: '#a06bd1', em: ['🌑', '👁️', '💜'] }, luz: { c: '#fff0a0', em: ['✨', '☀️', '✨'] },
};
export function ElementFx({ k, el }: { k: number; el: string }) {
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!k) return;
    a.setValue(1);
    Animated.timing(a, { toValue: 0, duration: 520, easing: Easing.out(Easing.quad), useNativeDriver: true }).start();
  }, [k]);
  if (!k) return null;
  const f = EL_FX[el] || EL_FX.fogo;
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: f.c, opacity: a.interpolate({ inputRange: [0, 1], outputRange: [0, 0.35] }) }]} />
      <View style={{ position: 'absolute', left: 0, right: 0, top: '30%', alignItems: 'center' }}><Burst k={k} emojis={f.em} n={12} radius={130} /></View>
    </View>
  );
}
