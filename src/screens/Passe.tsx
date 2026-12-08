import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Pass, Skins } from './Extras';

// Passe de Batalha da temporada + skins e missões de skin
export default function Passe() {
  return (
    <ScrollView contentContainerStyle={st.wrap}>
      <Pass />
      <Skins />
    </ScrollView>
  );
}
const st = StyleSheet.create({ wrap: { padding: 16, gap: 12 } });
