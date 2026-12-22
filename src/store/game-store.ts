import { create } from 'zustand';
import { connection } from '@/net/connection';
import { PROTOCOL_VERSION } from '@/protocol';
import { applyServerMessage, initialGameState, type GameState } from './game-state';

type GameActions = {
    join: (name: string) => void;
}

export const useGameStore = create<GameState & GameActions>()((set) => ({
  ...initialGameState,

  join: (name) => {
    set({ status: 'connecting', error: null });
    connection.connect({
      onOpen: () => connection.send({ type: 'hello', version: PROTOCOL_VERSION, name }),
      onMessage: (message) => set((state) => applyServerMessage(state, message)),
      onClose: () => set({ ...initialGameState, status: 'disconnected' }),
    });
  },
}));