import React from 'react';
import { Text as RNText, TextProps } from 'react-native';
import { tr } from './i18n';

// Text que traduz textos conhecidos (idioma escolhido nos Ajustes)
export function Text(props: TextProps) {
  const c = props.children;
  const out = typeof c === 'string' ? tr(c) : Array.isArray(c) ? c.map((x) => (typeof x === 'string' ? tr(x) : x)) : c;
  return <RNText {...props}>{out}</RNText>;
}
