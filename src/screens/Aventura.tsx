import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../tx';
import { useCtx } from '../ctx';
import { BAU, EXPS, ITEMS, PLANTS, harvest, plant, plantCost, useItem, MINA_MAX, buyBau, cavar, clock, collectExp, minaState, openBau, speedBau, speedCost, startExp } from '../game';
import { Btn, C, H, Mute, Panel } from '../ui';
import { play } from '../sfx';

// Aqui sempre tem algo para fazer: baús com tempo, mina sem custo de energia e expedições.
export default function Aventura() {
  const { g, now, run, toast, openModal } = useCtx();
  const mina = minaState(g, now);

  const open = (i: number) => {
    const tier = g.baus[i].k;
    const r = run((x) => openBau(x, i));
    if (!r) return;
    openModal({ type: 'chest', title: BAU[tier].n, items: r, tier });
  };
  const buy = (k: number) => {
    const r = run((x) => buyBau(x, k));
    if (!r) { toast('Gemas insuficientes.'); return; }
    openModal({ type: 'chest', title: BAU[k].n, items: r, tier: k });
  };
  const dig = () => {
    const r = run((x) => cavar(x));
    if (!r) { toast('Sem pás agora. Espere a próxima.'); return; }
    play('coin');
    toast(r);
  };

  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <Panel>
        <H>Baús do reino</H>
        <Mute>Abra de graça quando o tempo acabar. Baús melhores trazem mais cartas, energia e chance de mascote novo.</Mute>
        <View style={st.grid}>
          {g.baus.map((s, i) => {
            const left = s.t - now;
            const ready = left <= 0;
            const b = BAU[s.k];
            return (
              <View key={i} style={[st.slot, ready && { borderColor: C.gold }]}>
                <Text style={{ fontSize: 40 }}>{b.e}</Text>
                <Text style={st.sn}>{b.n.replace('Baú de ', '').replace('Baú ', '')}</Text>
                {ready ? (
                  <Btn label="ABRIR" onPress={() => open(i)} style={{ paddingVertical: 8, paddingHorizontal: 10 }} />
                ) : (
                  <>
                    <Text style={st.timer}>{clock(left)}</Text>
                    <Btn label={`💎 ${speedCost(g, i)}`} kind="teal" disabled={g.gems < speedCost(g, i)}
                      onPress={() => toast(run((x) => speedBau(x, i)))} style={{ paddingVertical: 6, paddingHorizontal: 8 }} />
                  </>
                )}
              </View>
            );
          })}
        </View>
      </Panel>

      <Panel>
        <H>Comprar baús</H>
        {[1, 2, 3, 4, 5].filter((k) => k !== 5 || g.xmas).map((k) => (
          <View key={k} style={st.row}>
            <Text style={{ fontSize: 32 }}>{BAU[k].e}</Text>
            <View style={{ flex: 1 }}>
              <H>{BAU[k].n}</H>
              <Mute>{BAU[k].cards} cartas · ⚡{BAU[k].en} · mascote {Math.round(BAU[k].pet * 100)}%</Mute>
            </View>
            <Btn label={`💎 ${BAU[k].price}`} disabled={g.gems < BAU[k].price} onPress={() => buy(k)} style={{ paddingHorizontal: 12 }} />
          </View>
        ))}
      </Panel>

      <Panel>
        <H>🎒 Mochila</H>
        <Mute>Itens que você acha em baús, mapas e cavernas. A bússola se usa dentro do Mapa.</Mute>
        {Object.entries(ITEMS).map(([id, it]) => {
          const n = g.items[id] || 0;
          if (!n) return null;
          return (
            <View key={id} style={st.row}>
              <Text style={{ fontSize: 30 }}>{it.e}</Text>
              <View style={{ flex: 1 }}><H>{it.n} x{n}</H><Mute>{it.d}</Mute></View>
              {id !== 'bussola' && <Btn label="Usar" kind="teal" style={{ paddingHorizontal: 14 }} onPress={() => {
                const r = run((x) => useItem(x, id));
                if (!r) return;
                play('coin');
                if (id === 'chave') openModal({ type: 'chest', title: 'Chave Dourada', items: r.slice(1), tier: 2 }); else toast(r.join(' '));
              }} />}
            </View>
          );
        })}
        {Object.values(g.items).every((n) => !n) && <Mute>Mochila vazia por enquanto.</Mute>}
      </Panel>

      <Panel>
        <H>🌱 Jardim dos Dragões</H>
        <Mute>Plante e volte depois para colher. Rende moedas, energia, gemas e essência (para evoluir dragões).</Mute>
        {g.garden.map((s, i) => {
          if (s.k < 0) {
            return (
              <View key={i} style={st.exp}>
                <Text style={st.sn}>Canteiro {i + 1} livre</Text>
                <View style={st.grid}>
                  {PLANTS.map((p, k) => (
                    <Btn key={k} kind="ghost" label={`${p.e} ${p.min}min · 🪙${plantCost(g, k)}`} disabled={g.coins < plantCost(g, k)} style={{ paddingHorizontal: 8, paddingVertical: 8 }}
                      onPress={() => { toast(run((x) => plant(x, i, k))); play('level'); }} />
                  ))}
                </View>
              </View>
            );
          }
          const left = s.t - now, p = PLANTS[s.k];
          return (
            <View key={i} style={st.exp}>
              <Text style={st.sn}>{left > 0 ? '🌱' : p.e} {p.n}</Text>
              {left > 0 ? <Text style={st.timer}>Cresce em {clock(left)}</Text>
                : <Btn label="Colher" onPress={() => { const r = run((x) => harvest(x, i)); if (r) { play('jackpot'); toast('Colheita: ' + r); } }} />}
            </View>
          );
        })}
      </Panel>

      <Panel>
        <H>Mina do reino</H>
        <Mute>Não gasta energia. Ganhe 1 pá a cada 45 segundos (máximo {MINA_MAX}).</Mute>
        <Text style={st.big}>⛏️ {mina.n}/{MINA_MAX}{mina.n < MINA_MAX ? `  ·  próxima em ${clock(mina.next)}` : ''}</Text>
        <Btn label="Cavar!" disabled={mina.n < 1} onPress={dig} />
      </Panel>

      <Panel>
        <H>Expedições</H>
        <Mute>Mande uma equipe e volte depois para pegar o tesouro.</Mute>
        {g.exp.map((s, i) => {
          if (s.k < 0) {
            return (
              <View key={i} style={st.exp}>
                <Text style={st.sn}>Equipe {i + 1} livre</Text>
                <View style={{ gap: 6 }}>
                  {EXPS.map((e, k) => (
                    <Btn key={k} kind="ghost" label={`${e.e} ${e.n} · ${e.min} min`} onPress={() => { run((x) => startExp(x, i, k)); play('level'); }} />
                  ))}
                </View>
              </View>
            );
          }
          const left = s.t - now, e = EXPS[s.k];
          return (
            <View key={i} style={st.exp}>
              <Text style={st.sn}>{e.e} {e.n}</Text>
              {left > 0
                ? <Text style={st.timer}>Volta em {clock(left)}</Text>
                : <Btn label="Pegar tesouro" onPress={() => {
                  const r = run((x) => collectExp(x, i));
                  if (r) { play('jackpot'); openModal({ type: 'info', title: 'Expedição concluída!', body: r }); }
                }} />}
            </View>
          );
        })}
      </Panel>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 16, gap: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  slot: { width: '47%', backgroundColor: C.panel2, borderRadius: 14, padding: 10, alignItems: 'center', gap: 6, borderWidth: 2, borderColor: 'transparent' },
  sn: { color: C.ink, fontWeight: '800' },
  timer: { color: C.gold, fontWeight: '800' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  big: { color: C.gold, fontSize: 18, fontWeight: '800' },
  exp: { backgroundColor: C.panel2, borderRadius: 12, padding: 10, gap: 8 },
});
