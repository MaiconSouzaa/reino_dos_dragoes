import React, { useCallback, useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { Text } from '../tx';
import { useCtx } from '../ctx';
import { RANK_PRIZE, titleName, claimRank, ranking, score } from '../game';
import { Btn, C, H, Mute, Panel } from '../ui';
import { Pet } from '../Art';
import { play } from '../sfx';
import { Row, byCode, codeOf, enabled, sync, top } from '../online';

const FACES = ['raposa', 'lobo', 'coruja', 'urso', 'tigre', 'leao', 'panda', 'filhote'];
type Tab = 'world' | 'friends' | 'realm';

function Line({ i, name, s, me }: { i: number; name: string; s: number; me?: boolean }) {
  return (
    <View style={[st.row, me && st.mine]}>
      <Text style={[st.pos, i < 3 && { color: C.gold }]}>{i + 1}º</Text>
      <Pet id={FACES[i % FACES.length]} size={34} />
      <Text style={{ flex: 1, color: me ? C.gold : C.ink, fontWeight: '800' }} numberOfLines={1}>{name}</Text>
      <Text style={{ color: C.mute, fontWeight: '800' }}>{s}</Text>
    </View>
  );
}

export default function Rank() {
  const { g, run, toast } = useCtx();
  const on = enabled();
  const [tab, setTab] = useState<Tab>(on ? 'world' : 'realm');
  const [code, setCode] = useState('');
  const [world, setWorld] = useState<Row[] | null>(null);
  const [friends, setFriends] = useState<Row[]>([]);
  const [name, setName] = useState(g.name);
  const [add, setAdd] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    if (!on) return;
    setBusy(true);
    const c = await sync(g);
    setCode(c);
    const t = await top(c);
    setWorld(t);
    const fr: Row[] = [];
    for (const f of g.friends) { const r = await byCode(f, c); if (r) fr.push(r); }
    setFriends(fr);
    setBusy(false);
  }, [g.name, g.friends.length, g.lvl, g.dragons.length]);

  useEffect(() => { load(); }, []);

  const saveName = () => {
    const n = name.trim().slice(0, 16);
    if (n.length < 2) { toast('O nome precisa de pelo menos 2 letras.'); return; }
    run((x) => { x.name = n; });
    toast('Nome salvo!');
    setTimeout(load, 300);
  };
  const addFriend = async () => {
    const c = add.trim().toUpperCase();
    if (c.length !== 6) { toast('O código tem 6 letras ou números.'); return; }
    if (c === code) { toast('Esse é o seu próprio código.'); return; }
    if (g.friends.includes(c)) { toast('Esse amigo já está na lista.'); return; }
    const r = await byCode(c, code);
    if (!r) { toast('Código não encontrado.'); return; }
    run((x) => { x.friends.push(c); });
    setAdd(''); toast(`${r.name} adicionado!`); setTimeout(load, 300);
  };

  const list = ranking(g);
  const pos = list.findIndex((x) => x.me);
  const wpos = world ? world.findIndex((x) => x.me) : -1;

  return (
    <ScrollView contentContainerStyle={st.wrap} keyboardShouldPersistTaps="handled">
      <Panel>
        <H>Ranking</H>
        <View style={st.tabs}>
          {([['world', 'Mundial'], ['friends', 'Amigos'], ['realm', 'Rivais']] as [Tab, string][]).map(([id, l]) => (
            <Pressable key={id} onPress={() => setTab(id)} style={[st.tab, tab === id && st.tabOn]}>
              <Text style={[st.tabT, tab === id && { color: '#06201c' }]}>{l}</Text>
            </Pressable>
          ))}
        </View>
      </Panel>

      {tab !== 'realm' && !on && (
        <Panel><H>Ranking mundial em breve</H><Mute>O servidor online ainda não foi ligado nesta versão. Use a aba Rivais, que funciona sem internet.</Mute></Panel>
      )}

      {tab !== 'realm' && on && (
        <Panel>
          <Text style={st.me}>Seu código de amigo: {code || '...'}</Text>
          <Mute>Passe esse código para um amigo adicionar você. Seu nome aparece para todos os jogadores: não use o seu nome verdadeiro.</Mute>
          <View style={st.inRow}>
            <TextInput style={st.input} value={name} onChangeText={setName} maxLength={16} placeholder="Seu apelido" placeholderTextColor={C.mute} />
            <Btn label="Salvar" kind="teal" onPress={saveName} style={{ paddingHorizontal: 16 }} />
          </View>
          <Btn label={busy ? 'Atualizando...' : 'Atualizar'} kind="ghost" disabled={busy} onPress={load} />
        </Panel>
      )}

      {tab === 'world' && on && (
        <Panel>
          <Text style={st.me}>{wpos >= 0 ? `Seu lugar: ${wpos + 1}º` : 'Você ainda não está no top 20'} · {score(g)} pontos</Text>
          {world === null ? <Mute>Carregando...</Mute> : world.length === 0 ? <Mute>Não consegui falar com o servidor. Tente de novo.</Mute>
            : world.map((x, i) => <Line key={x.code + i} i={i} name={x.name} s={x.score} me={x.me} />)}
        </Panel>
      )}

      {tab === 'friends' && on && (
        <Panel>
          <H>Amigos</H>
          <View style={st.inRow}>
            <TextInput style={st.input} value={add} onChangeText={(t) => setAdd(t.toUpperCase())} maxLength={6} autoCapitalize="characters" placeholder="Código do amigo" placeholderTextColor={C.mute} />
            <Btn label="Adicionar" kind="teal" onPress={addFriend} style={{ paddingHorizontal: 12 }} />
          </View>
          {[...friends, { code, name: (g.name || 'Você') + ' · ' + titleName(g), score: score(g), lvl: g.lvl, dragons: g.dragons.length, me: true } as Row]
            .sort((a, b) => b.score - a.score)
            .map((x, i) => <Line key={x.code + i} i={i} name={x.name} s={x.score} me={x.me} />)}
          {friends.length === 0 && <Mute>Adicione o código de um amigo para disputar com ele.</Mute>}
        </Panel>
      )}

      {tab === 'realm' && (
        <>
          <Panel>
            <Mute>Você contra os rivais do reino, que são personagens do jogo e não jogadores reais. Funciona sem internet. Reinicia toda segunda-feira.</Mute>
            <Text style={st.me}>Seu lugar: {pos + 1}º · {score(g)} pontos</Text>
          </Panel>
          <Panel>{list.map((x, i) => <Line key={x.n} i={i} name={x.n} s={x.s} me={x.me} />)}</Panel>
          <Panel>
            <H>Prêmio da semana</H>
            <Mute>1º lugar: {RANK_PRIZE[0]} gemas · 2º: {RANK_PRIZE[1]} · 3º: {RANK_PRIZE[2]}</Mute>
            <Btn label="Pegar prêmio (top 3)" kind="teal" disabled={pos > 2}
              onPress={() => { const m = run((x) => claimRank(x)); toast(m); if (m.startsWith('Top')) play('coin'); }} />
          </Panel>
        </>
      )}
    </ScrollView>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  me: { color: C.gold, fontSize: 16, fontWeight: '900' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 4, paddingHorizontal: 6, borderRadius: 10 },
  mine: { backgroundColor: C.panel2 },
  pos: { width: 30, color: C.mute, fontWeight: '900' },
  tabs: { flexDirection: 'row', gap: 8 },
  tab: { flex: 1, paddingVertical: 8, borderRadius: 10, backgroundColor: C.panel2, alignItems: 'center', borderWidth: 1, borderColor: C.line },
  tabOn: { backgroundColor: C.teal },
  tabT: { color: C.ink, fontWeight: '800' },
  inRow: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  input: { flex: 1, backgroundColor: C.panel2, color: C.ink, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, borderWidth: 1, borderColor: C.line, fontWeight: '700' },
});
