import { create } from 'zustand';
import { Player, ChatMessage } from '../types';

interface GameState {
  players: Map<string, Player>;
  chatMessages: ChatMessage[];
  addPlayer: (player: Player) => void;
  removePlayer: (id: string) => void;
  updatePlayerPosition: (id: string, position: { x: number; y: number }) => void;
  addChatMessage: (message: ChatMessage) => void;
  clearPlayers: () => void;
}

export const useGameStore = create<GameState>((set) => ({
  players: new Map(),
  chatMessages: [],

  addPlayer: (player) =>
    set((state) => {
      const newPlayers = new Map(state.players);
      newPlayers.set(player.id, player);
      return { players: newPlayers };
    }),

  removePlayer: (id) =>
    set((state) => {
      const newPlayers = new Map(state.players);
      newPlayers.delete(id);
      return { players: newPlayers };
    }),

  updatePlayerPosition: (id, position) =>
    set((state) => {
      const newPlayers = new Map(state.players);
      const player = newPlayers.get(id);
      if (player) {
        player.position = position;
        newPlayers.set(id, player);
      }
      return { players: newPlayers };
    }),

  addChatMessage: (message) =>
    set((state) => ({
      chatMessages: [...state.chatMessages, message]
    })),

  clearPlayers: () =>
    set({ players: new Map(), chatMessages: [] })
}));
