import { createContext, useContext } from 'react';
import { Game } from './game';

export type Modal = { type: 'attack' } | { type: 'raid' } | { type: 'invasion'; body: string } | { type: 'info'; title: string; body: string } | { type: 'chest'; title: string; items: string[]; tier: number } | null;

export type Ctx = {
  g: Game;
  now: number;
  // Roda uma ação sobre uma cópia do estado, salva e devolve o resultado
  run: <T>(fn: (g: Game) => T) => T;
  toast: (msg: string) => void;
  openModal: (m: Modal) => void;
  closeModal: () => void;
  goTab: (t: string) => void;
};

export const GameCtx = createContext<Ctx>(null as any);
export const useCtx = () => useContext(GameCtx);
