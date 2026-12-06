import React from 'react';
import { SvgXml } from 'react-native-svg';
import { iconSvg, sceneSvg } from './art';

export function Icon({ name, size = 40, color }: { name: string; size?: number; color?: string }) {
  return <SvgXml xml={iconSvg(name, color)} width={size} height={size} />;
}

export function Scene({ world, height = 120 }: { world: number; height?: number }) {
  return <SvgXml xml={sceneSvg(world)} width="100%" height={height} preserveAspectRatio="xMidYMid slice" />;
}
