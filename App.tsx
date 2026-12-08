import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, Animated, Platform, Pressable, ScrollView, SafeAreaView, StyleSheet, View } from 'react-native';
import { Text } from './src/tx';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { GameCtx, Modal } from './src/ctx';
import {
  Game, SEA_REW, seaState, seasonNow, quizState, cofreMax, bossHits, flashNow, fishState, nestYield, nestMood, diceState, SKIN_QUESTS, passLvl, achReady, awayEvent, BOSSES, canRescue, comeback, tower, clone, cost, daily, DAILY, fmt, arenaState, scratchReady, shieldMax, DRAGONS, CAVE_DRAGONS, minaState, stepState, torchState, caveIncome, newGame, patrolAmount, streakInfo, tick, wheelReady,
} from './src/game';
import { C } from './src/ui';
import { Icon } from './src/Art';
import { SvgXml } from 'react-native-svg';
import { bgSvg } from './src/art';
import { FloatText, FlyingDragons, Garland, Realism, SnowFall } from './src/fx';
import { askPermission, clearPlan, plan } from './src/notify';
import Spin from './src/screens/Spin';
import Village from './src/screens/Village';
import Dragons from './src/screens/Dragons';
import Pets from './src/screens/Pets';
import Cards from './src/screens/Cards';
import Daily from './src/screens/Daily';
import Aventura from './src/screens/Aventura';
import Mapa from './src/screens/Mapa';
import Natal from './src/screens/Natal';
import Arena from './src/screens/Arena';
import Tutorial from './src/screens/Tutorial';
import Caverna from './src/screens/Caverna';
import Tower from './src/screens/Tower';
import Shop from './src/screens/Shop';
import Rank from './src/screens/Rank';
import Evento from './src/screens/Evento';
import { setLang } from './src/i18n';
import Masmorra from './src/screens/Masmorra';
import Cidade from './src/screens/Cidade';
import Cla from './src/screens/Cla';
import Templo from './src/screens/Templo';
import Campanha from './src/screens/Campanha';
import Chefe from './src/screens/Chefe';
import Ninho from './src/screens/Ninho';
import Jogos from './src/screens/Jogos';
import Dados from './src/screens/Dados';
import Passe from './src/screens/Passe';
import Intro from './src/screens/Intro';
import { setMuted, setTrack } from './src/sfx';
import { AttackModal, ChestModal, InfoModal, InvasionModal, RaidModal } from './src/screens/Modals';

const KEY = 'reino_dos_dragoes_v1';
const TABS = [
  { id: 'spin', label: 'Giro', icon: '🎰' },
  { id: 'sea', label: 'Evento', icon: '🎉' },
  { id: 'camp', label: 'Campanha', icon: '🗺️' },
  { id: 'dg', label: 'Masmorra', icon: '🕳️' },
  { id: 'city', label: 'Cidade', icon: '🏙️' },
  { id: 'clan', label: 'Clã', icon: '🛡️' },
  { id: 'temple', label: 'Templo', icon: '⛩️' },
  { id: 'boss', label: 'Chefe', icon: '👹' },
  { id: 'dice', label: 'Dados', icon: '🎲' },
  { id: 'games', label: 'Jogos', icon: '🎣' },
  { id: 'nest', label: 'Ninho', icon: '🥚' },
  { id: 'arena', label: 'Arena', icon: '🏟️' },
  { id: 'pass', label: 'Passe', icon: '🎫' },
  { id: 'natal', label: 'Natal', icon: '🎅' },
  { id: 'adv', label: 'Aventura', icon: '🧭' },
  { id: 'map', label: 'Mapa', icon: '🗺️' },
  { id: 'cave', label: 'Caverna', icon: '🕳️' },
  { id: 'village', label: 'Vila', icon: '🏰' },
  { id: 'dragons', label: 'Dragões', icon: '🐉' },
  { id: 'pets', label: 'Bichos', icon: '🦊' },
  { id: 'tower', label: 'Torre', icon: '🗼' },
  { id: 'cards', label: 'Cartas', icon: '🃏' },
  { id: 'shop', label: 'Loja', icon: '🛒' },
  { id: 'rank', label: 'Ranking', icon: '🏅' },
  { id: 'daily', label: 'Missões', icon: '📅' },
] as const;

const GROUPS = [
  { id: 'play', label: 'Jogar', icon: '🎰', tabs: ['spin', 'dice', 'games', 'sea'] },
  { id: 'dragons', label: 'Dragões', icon: '🐉', tabs: ['dragons', 'nest', 'arena', 'pets', 'cards'] },
  { id: 'adv', label: 'Aventura', icon: '🧭', tabs: ['camp', 'dg', 'boss', 'adv', 'map', 'cave'] },
  { id: 'realm', label: 'Reino', icon: '🏰', tabs: ['village', 'city', 'clan', 'temple', 'tower', 'natal', 'daily'] },
  { id: 'shop', label: 'Loja', icon: '🛒', tabs: ['shop', 'pass', 'rank'] },
] as const;

function GameApp({ onReady, introOn }: { onReady: () => void; introOn: boolean }) {
  const [g, setG] = useState<Game | null>(null);
  const gRef = useRef<Game | null>(null);
  const [now, setNow] = useState(Date.now());
  const [tab, setTabRaw] = useState<string>('spin');
  const lastIn = useRef<Record<string, string>>({});
  const setTab = (t: string) => { const gp = GROUPS.find((x) => (x.tabs as readonly string[]).includes(t)); if (gp) lastIn.current[gp.id] = t; setTabRaw(t); };
  const [modal, setModal] = useState<Modal>(null);
  const [toastMsg, setToastMsg] = useState('');
  const toastT = useRef<any>(null);

  const commit = (n: Game) => {
    gRef.current = n;
    setG(n);
    AsyncStorage.setItem(KEY, JSON.stringify(n)).catch(() => {});
  };

  const toast = useCallback((m: string) => {
    if (!m) return;
    setToastMsg(m);
    clearTimeout(toastT.current);
    toastT.current = setTimeout(() => setToastMsg(''), 3200);
  }, []);

  const run = useCallback(<T,>(fn: (x: Game) => T): T => {
    const n = clone(gRef.current as Game);
    tick(n);
    const r = fn(n);
    commit(n);
    return r;
  }, []);

  // Abre o jogo: carrega o save, devolve a energia e vê se algum rival atacou
  useEffect(() => {
    (async () => {
      let s: Game = newGame();
      try {
        const raw = await AsyncStorage.getItem(KEY);
        if (raw) s = { ...newGame(), ...JSON.parse(raw) };
      } catch (e) {}
      tick(s);
      daily(s);
      const cb = comeback(s);
      const ev = awayEvent(s);
      commit(s);
      if (cb) setTimeout(() => toast(cb), 1500);
      if (s.welcome) {
        run((x) => { x.welcome = false; });
        setModal({
          type: 'info',
          title: 'Bem-vindo ao Reino dos Dragões!',
          body: 'Gire os rolos para ganhar moedas, atacar rivais e saquear tesouros. Use as moedas para melhorar sua vila, junte fragmentos para libertar dragões e volte todo dia: missões, roleta e baús renovam sozinhos.',
        });
      } else if (ev) setModal({ type: 'invasion', body: ev });
    })();
  }, []);

  // Avisos: ao sair do app agenda os lembretes; ao voltar, limpa
  useEffect(() => {
    askPermission();
    const sub = AppState.addEventListener('change', (st) => {
      if (st === 'background' && gRef.current) plan(gRef.current);
      if (st === 'active') clearPlan();
    });
    return () => sub.remove();
  }, []);

  // Relógio: energia volta com o tempo e os contadores andam
  useEffect(() => {
    const iv = setInterval(() => {
      const cur = gRef.current;
      if (!cur) return;
      const n = clone(cur);
      tick(n);
      if (n.energy !== cur.energy) commit(n);
      setNow(Date.now());
    }, 1000);
    return () => clearInterval(iv);
  }, []);

  // O contador de moedas dá um pulinho sempre que o jogador ganha moedas
  const pop = useRef(new Animated.Value(1)).current;
  const [float, setFloat] = useState<{ k: number; t: string } | null>(null);
  useEffect(() => { if (!float) return; const t = setTimeout(() => setFloat(null), 1200); return () => clearTimeout(t); }, [float?.k]);
  const lastCoins = useRef(0);
  useEffect(() => {
    if (!g) return;
    if (g.coins > lastCoins.current && lastCoins.current > 0) {
      setFloat({ k: Date.now(), t: '+' + fmt(g.coins - lastCoins.current) });
      Animated.sequence([
        Animated.timing(pop, { toValue: 1.3, duration: 120, useNativeDriver: true }),
        Animated.timing(pop, { toValue: 1, duration: 160, useNativeDriver: true }),
      ]).start();
    }
    lastCoins.current = g.coins;
  }, [g?.coins]);

  useEffect(() => { if (g) setMuted(g.mute); }, [g?.mute]);
  useEffect(() => { setTrack(tab === 'natal' ? 'natal' : ['boss', 'camp', 'dg', 'arena'].includes(tab) ? 'batalha' : 'tema'); }, [tab]);
  // Tela cheia: esconde a barra de botões do Android (volta ao deslizar da borda)
  useEffect(() => {
    if (Platform.OS !== 'android') return;
    const hide = () => { try { const NB = require('expo-navigation-bar'); NB.setVisibilityAsync('hidden'); NB.setBehaviorAsync?.('overlay-swipe'); } catch (e) {} };
    hide();
    const sub = AppState.addEventListener('change', (s) => { if (s === 'active') hide(); });
    return () => sub.remove();
  }, []);
  useEffect(() => { if (g) onReady(); }, [!!g]);

  if (!g) return <View style={{ flex: 1, backgroundColor: C.bg }} />;
  setLang(g.lang);

  const badge: Record<string, boolean> = {
    village: g.b.some((l, i) => l < 5 && g.coins >= cost(g, i)),
    dragons: canRescue(g) || patrolAmount(g) > 500,
    pets: g.treats > 0,
    cards: Date.now() >= g.chestT,
    pass: passLvl(g) > g.pass.free.length || SKIN_QUESTS.some((q) => !g.sq.includes(q.id) && q.f(g) >= q.n),
    dice: diceState(g, now).n >= 3,
    dg: !!g.dg.run || g.energy >= 100,
    city: g.coins >= 200000 * (1 + g.lvl),
    sea: !!seasonNow() && SEA_REW.some((r, i) => seaState(g).tok >= r.t && !g.sea.got.includes(i)),
    camp: g.energy >= 40 && g.camp.length < 40,
    boss: bossHits(g, now).n >= 3 || !!flashNow(),
    games: fishState(g, now).n >= 2 || quizState(g).i < 3 || g.cofre >= cofreMax(g) * 0.2,
    nest: g.dragons.some((id) => nestYield(g, id, now) > 0 || nestMood(g, id, now) < 40),
    arena: arenaState(g, now).n >= 3 || scratchReady(g, now),
    natal: g.energy >= 25 || stepState(g, now).n >= 4,
    map: stepState(g, now).n >= 4,
    cave: torchState(g, now).n >= 1 || g.cave.inc.some((e) => e.d && now >= e.t) || caveIncome(g, now) > 3000,
    adv: g.baus.some((b) => now >= b.t) || minaState(g, now).n >= 5 || g.exp.some((e) => e.k < 0 || now >= e.t),
    tower: tower(clone(g)).floor < BOSSES.length,
    daily: achReady(g) || !streakInfo(g).claimed || wheelReady(g) || DAILY.some((m) => (g.daily.p[m.id] || 0) >= m.n && !g.daily.c[m.id]),
  };

  const grp = GROUPS.find((x) => (x.tabs as readonly string[]).includes(tab)) || GROUPS[0];
  const Screen = { spin: Spin, arena: Arena, sea: Evento, camp: Campanha, dg: Masmorra, city: Cidade, clan: Cla, temple: Templo, boss: Chefe, nest: Ninho, games: Jogos, dice: Dados, pass: Passe, natal: Natal, adv: Aventura, map: Mapa, cave: Caverna, village: Village, dragons: Dragons, pets: Pets, tower: Tower, cards: Cards, shop: Shop, rank: Rank, daily: Daily }[tab] as React.ComponentType;

  return (
    <GameCtx.Provider value={{ g, now, run, toast, openModal: setModal, closeModal: () => setModal(null), goTab: setTab }}>
      <SafeAreaView style={st.root}>
        <SvgXml xml={bgSvg()} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={StyleSheet.absoluteFill} pointerEvents="none" />
        <StatusBar style="light" hidden />
        {g.xmas && !g.light && <Garland />}
        <View style={st.head}>
          <Animated.View style={[st.chip, { transform: [{ scale: pop }] }]}><Icon name="coin" size={22} /><Text style={st.res}>{fmt(g.coins)}</Text></Animated.View>
          <View style={st.chip}><Icon name="gem" size={22} /><Text style={st.res}>{g.gems}</Text></View>
          <View style={st.chip}><Icon name="bolt" size={22} /><Text style={st.res}>{g.energy}</Text></View>
          <View style={st.chip}><Icon name="shield" size={22} /><Text style={st.res}>{g.shield}/{shieldMax(g)}</Text></View>
          {float && <View style={st.floatBox} pointerEvents="none"><FloatText key={float.k} text={float.t} /></View>}
        </View>
        <View style={{ flex: 1 }}><Screen /></View>
        {!g.light && <FlyingDragons colors={[...g.dragons.map((id) => DRAGONS.find((d) => d.id === id)?.col), ...g.cave.dr.map((id) => CAVE_DRAGONS.find((d) => d.id === id)?.col)].filter(Boolean) as string[]} />}
        {g.xmas && !g.light && <SnowFall />}
        {!g.xmas && !g.light && seasonNow() && <SnowFall em={seasonNow()!.fall} />}
        {g.real && !g.light && <Realism />}
        {!!toastMsg && <View style={st.toast} pointerEvents="none"><Text style={st.toastT}>{toastMsg}</Text></View>}
        {grp.tabs.length > 1 && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={st.sub} contentContainerStyle={{ paddingHorizontal: 8, gap: 6, alignItems: 'center' }}>
            {grp.tabs.map((id) => {
              const t = TABS.find((x) => x.id === id)!;
              return (
                <Pressable key={id} style={[st.chipTab, tab === id && st.chipOn]} onPress={() => setTab(id)}>
                  <Text style={{ fontSize: 15 }}>{t.icon}</Text>
                  <Text style={[st.chipT, tab === id && { color: C.gold }]}>{t.label}</Text>
                  {badge[id] && tab !== id && <View style={st.dot2} />}
                </Pressable>
              );
            })}
          </ScrollView>
        )}
        <View style={st.nav2}>
          {GROUPS.map((gp) => {
            const on = gp.id === grp.id, hot = gp.tabs.some((id) => badge[id] && id !== tab);
            return (
              <Pressable key={gp.id} style={[st.grp, on && st.tabOn]} onPress={() => { const to = lastIn.current[gp.id] || gp.tabs[0]; setTab(to); }}>
                <Text style={{ fontSize: 24, opacity: on ? 1 : 0.55 }}>{gp.icon}</Text>
                <Text style={[st.tl, on && { color: C.gold }]}>{gp.label}</Text>
                {hot && !on && <View style={st.dot} />}
              </Pressable>
            );
          })}
        </View>
        {modal?.type === 'attack' && <AttackModal />}
        {modal?.type === 'raid' && <RaidModal />}
        {modal?.type === 'invasion' && <InvasionModal body={modal.body} />}
        {!introOn && !g.tut && !modal && <Tutorial onDone={() => { run((x) => { x.tut = true; }); setTab('spin'); }} />}
        {modal?.type === 'chest' && <ChestModal title={modal.title} items={modal.items} tier={modal.tier} />}
        {modal?.type === 'info' && <InfoModal title={modal.title} body={modal.body} />}
      </SafeAreaView>
    </GameCtx.Provider>
  );
}

const st = StyleSheet.create({
  root: { flex: 1, backgroundColor: 'transparent' },
  head: { flexDirection: 'row', justifyContent: 'space-around', paddingBottom: 10, paddingTop: 36, backgroundColor: '#0e1822ee', borderBottomWidth: 1, borderBottomColor: C.line },
  floatBox: { position: 'absolute', left: 16, top: 74 },
  res: { color: C.ink, fontSize: 16, fontWeight: '800' },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: '#08121a', borderRadius: 16, paddingHorizontal: 10, paddingVertical: 4, borderWidth: 1, borderColor: C.line },
  sub: { flexGrow: 0, maxHeight: 40, backgroundColor: '#0e1822ee', borderTopWidth: 1, borderTopColor: C.line },
  chipTab: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 14, backgroundColor: '#162634' },
  chipOn: { backgroundColor: '#1e3a4c', borderWidth: 1, borderColor: C.gold },
  chipT: { color: C.mute, fontSize: 12, fontWeight: '700' },
  dot2: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#ff4a4a' },
  nav2: { flexDirection: 'row', backgroundColor: '#0e1822ee', borderTopWidth: 1, borderTopColor: C.line, paddingBottom: 4 },
  grp: { flex: 1, alignItems: 'center', gap: 2, paddingVertical: 6, borderRadius: 12 },
  nav: { flexGrow: 0, backgroundColor: '#0e1822ee', borderTopWidth: 1, borderTopColor: C.line },
  tab: { width: 68, alignItems: 'center', gap: 2, paddingVertical: 4, borderRadius: 12 },
  tabOn: { backgroundColor: '#1e3240' },
  tl: { color: C.mute, fontSize: 10, fontWeight: '700' },
  dot: { position: 'absolute', top: 0, right: '22%', width: 9, height: 9, borderRadius: 5, backgroundColor: C.ember },
  toast: { position: 'absolute', left: 16, right: 16, bottom: 96, backgroundColor: '#000d', padding: 12, borderRadius: 12, borderWidth: 1, borderColor: C.line },
  toastT: { color: C.ink, fontWeight: '700', textAlign: 'center' },
});

// A abertura fica por cima enquanto o jogo carrega o progresso salvo
export default function App() {
  const [intro, setIntro] = useState(true);
  const [ready, setReady] = useState(false);
  return (
    <View style={{ flex: 1, backgroundColor: '#0b0418', alignItems: 'center' }}>
      <View style={{ flex: 1, width: '100%', maxWidth: Platform.OS === 'web' ? 520 : undefined, backgroundColor: '#1a0a2e' }}>
        <GameApp onReady={() => setReady(true)} introOn={intro} />
        {intro && <Intro ready={ready} onDone={() => setIntro(false)} />}
      </View>
    </View>
  );
}
