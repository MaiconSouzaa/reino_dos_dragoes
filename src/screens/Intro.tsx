import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Dimensions, Easing, Pressable, StyleSheet, Text, View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { dragonSvg, introSvg } from '../art';
import { play, startMusic } from '../sfx';

const { width: SW, height: H } = Dimensions.get('window');
const W = Math.min(SW, 520);
const DRAGON = Math.min(W * 0.62, 260);

function Spark({ i }: { i: number }) {
  const v = useRef(new Animated.Value(0)).current;
  const x = useMemo(() => ((i * 53) % 100) / 100 * W, [i]);
  useEffect(() => {
    const go = () => { v.setValue(0); Animated.timing(v, { toValue: 1, duration: 3200 + (i % 5) * 500, delay: (i * 380) % 2600, easing: Easing.out(Easing.quad), useNativeDriver: true }).start(go); };
    go();
  }, []);
  return (
    <Animated.View pointerEvents="none" style={{
      position: 'absolute', left: x, bottom: H * 0.1, width: 8 + (i % 3) * 4, height: 8 + (i % 3) * 4, borderRadius: 8,
      backgroundColor: i % 2 ? '#ffd36a' : '#ff9a3c',
      opacity: v.interpolate({ inputRange: [0, 0.15, 1], outputRange: [0, 1, 0] }),
      transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, -H * 0.6] }) }],
    }} />
  );
}

// Abertura em tela cheia. Toque para entrar; segue sozinha depois de alguns segundos.
export default function Intro({ ready, onDone }: { ready: boolean; onDone: () => void }) {
  const fly = useRef(new Animated.Value(0)).current;
  const logo = useRef(new Animated.Value(0)).current;
  const hover = useRef(new Animated.Value(0)).current;
  const blink = useRef(new Animated.Value(0)).current;
  const out = useRef(new Animated.Value(1)).current;
  const bolt = useRef(new Animated.Value(0)).current;
  const [canGo, setCanGo] = useState(false);
  const leaving = useRef(false);

  const leave = () => {
    if (leaving.current) return;
    leaving.current = true;
    startMusic();
    Animated.timing(out, { toValue: 0, duration: 450, useNativeDriver: true }).start(onDone);
  };

  useEffect(() => {
    startMusic();
    const snd = setTimeout(() => play('level'), 700);
    Animated.timing(fly, { toValue: 1, duration: 2100, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
    Animated.sequence([Animated.delay(1300), Animated.spring(logo, { toValue: 1, friction: 6, tension: 60, useNativeDriver: true })]).start(() => play('coin'));
    Animated.loop(Animated.sequence([
      Animated.timing(hover, { toValue: 1, duration: 1400, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      Animated.timing(hover, { toValue: 0, duration: 1400, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
    ])).start();
    Animated.loop(Animated.sequence([
      Animated.timing(blink, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(blink, { toValue: 0.25, duration: 800, useNativeDriver: true }),
    ])).start();
    const strike = () => Animated.sequence([
      Animated.timing(bolt, { toValue: 0.55, duration: 70, useNativeDriver: true }),
      Animated.timing(bolt, { toValue: 0.1, duration: 80, useNativeDriver: true }),
      Animated.timing(bolt, { toValue: 0.4, duration: 60, useNativeDriver: true }),
      Animated.timing(bolt, { toValue: 0, duration: 400, useNativeDriver: true }),
    ]).start();
    const lt = setInterval(strike, 2600);
    const lt0 = setTimeout(strike, 500);
    const t1 = setTimeout(() => setCanGo(true), 2600);
    return () => { clearTimeout(t1); clearTimeout(snd); clearInterval(lt); clearTimeout(lt0); };
  }, []);

  useEffect(() => {
    if (!ready || !canGo) return;
    const t = setTimeout(leave, 3500);
    return () => clearTimeout(t);
  }, [ready, canGo]);

  return (
    <Animated.View style={[StyleSheet.absoluteFill, { opacity: out, backgroundColor: '#1a0a2e' }]}>
      <Pressable style={{ flex: 1 }} onPress={() => ready && canGo && leave()}>
        <SvgXml xml={introSvg()} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={StyleSheet.absoluteFill} />
        {Array.from({ length: 14 }, (_, i) => <Spark key={i} i={i} />)}

        <Animated.View style={{
          position: 'absolute', top: H * 0.1, left: (W - DRAGON) / 2,
          transform: [
            { translateX: fly.interpolate({ inputRange: [0, 1], outputRange: [W, 0] }) },
            { translateY: hover.interpolate({ inputRange: [0, 1], outputRange: [-10, 12] }) },
            { rotate: fly.interpolate({ inputRange: [0, 1], outputRange: ['-18deg', '0deg'] }) },
          ],
        }}>
          <View style={st.glow} />
          <SvgXml xml={dragonSvg('#ff5a1f')} width={DRAGON} height={DRAGON} />
        </Animated.View>

        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: '#e9e4ff', opacity: bolt }]} />
        <Animated.View style={[st.title, { opacity: logo, transform: [{ scale: logo.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] }) }] }]}>
          <Text style={st.small}>REINO DOS</Text>
          <Text style={st.big}>DRAGÕES</Text>
          <Text style={st.tag}>Resgate os dragões. Salve o reino.</Text>
        </Animated.View>

        <Animated.Text style={[st.tap, { opacity: canGo ? blink : 0 }]}>
          {ready ? 'Toque para jogar' : 'Carregando seu reino...'}
        </Animated.Text>
      </Pressable>
    </Animated.View>
  );
}

const st = StyleSheet.create({
  glow: { position: 'absolute', left: -DRAGON * 0.15, top: -DRAGON * 0.1, width: DRAGON * 1.3, height: DRAGON * 1.3, borderRadius: DRAGON, backgroundColor: '#ff8a3c', opacity: 0.22 },
  title: { position: 'absolute', left: 0, right: 0, top: H * 0.1 + DRAGON + 18, alignItems: 'center' },
  small: { color: '#ffe27a', fontSize: 20, fontWeight: '800', letterSpacing: 9, textShadowColor: '#000b', textShadowRadius: 8 },
  big: { color: '#ff9a3c', fontSize: Math.min(W * 0.15, 64), fontWeight: '900', letterSpacing: 3, textShadowColor: '#7a1a00', textShadowOffset: { width: 0, height: 4 }, textShadowRadius: 10 },
  tag: { color: '#ffe9c9', fontSize: 14, marginTop: 6, letterSpacing: 1, textShadowColor: '#000b', textShadowRadius: 6 },
  tap: { position: 'absolute', bottom: H * 0.09, alignSelf: 'center', color: '#fff', fontSize: 18, fontWeight: '800', letterSpacing: 2, textShadowColor: '#000', textShadowRadius: 6 },
});
