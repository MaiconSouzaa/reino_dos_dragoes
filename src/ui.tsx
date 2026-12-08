import React from 'react';
import { Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import { Text } from './tx';

export const C = {
  bg: '#0f1a20', panel: '#172630', panel2: '#1e3240', line: '#2a4452',
  ink: '#eef3f1', mute: '#9fb3b8', gold: '#f3bf4b', ember: '#ff7a3c',
  teal: '#3cc4b0', danger: '#e5595b',
};

export function Btn({ label, onPress, disabled, kind = 'ember', style }: {
  label: string; onPress: () => void; disabled?: boolean; kind?: 'ember' | 'teal' | 'ghost'; style?: ViewStyle;
}) {
  const bg = kind === 'ember' ? C.ember : kind === 'teal' ? C.teal : 'transparent';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        s.btn,
        { backgroundColor: bg, borderColor: kind === 'ghost' ? C.line : bg, borderBottomColor: kind === 'ember' ? '#b8481a' : kind === 'teal' ? '#1f8a7a' : '#12202a', borderBottomWidth: pressed ? 1 : 5, marginTop: pressed ? 4 : 0, opacity: disabled ? 0.4 : 1 },
        style,
      ]}
    >
      <Text style={[s.btnT, kind === 'ghost' && { color: C.ink }]}>{label}</Text>
    </Pressable>
  );
}

export function Panel({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[s.panel, style]}>{children}</View>;
}

export function Bar({ v, max, color = C.teal }: { v: number; max: number; color?: string }) {
  const pct = Math.max(0, Math.min(1, max ? v / max : 0)) * 100;
  return (
    <View style={s.bar}>
      <View style={{ width: `${pct}%`, height: '100%', backgroundColor: color, borderRadius: 6 }} />
    </View>
  );
}

export const H = ({ children }: { children: React.ReactNode }) => <Text style={s.h}>{children}</Text>;
export const Mute = ({ children, style }: { children: React.ReactNode; style?: any }) => (
  <Text style={[{ color: C.mute, fontSize: 13 }, style]}>{children}</Text>
);

const s = StyleSheet.create({
  btn: { borderRadius: 12, paddingVertical: 12, paddingHorizontal: 16, alignItems: 'center', borderWidth: 1 },
  btnT: { color: '#1a0f08', fontWeight: '800', fontSize: 15 },
  panel: { backgroundColor: C.panel, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: C.line, borderTopColor: '#3a5a6c', borderBottomWidth: 3, borderBottomColor: '#0a141b', gap: 8, elevation: 4, shadowColor: '#000', shadowOpacity: 0.4, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } },
  bar: { height: 10, backgroundColor: C.panel2, borderRadius: 6, overflow: 'hidden' },
  h: { color: C.ink, fontSize: 20, fontWeight: '800' },
});
