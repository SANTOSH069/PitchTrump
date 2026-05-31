/**
 * Card store
 * Persisted collection of user's cards
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Card, CardArchetype } from '@shared/types/card';

interface CardStore {
  // State
  cards: Map<string, Card>;
  starterPackClaimed: boolean;

  // Actions
  addCard: (card: Card) => void;
  removeCard: (cardId: string) => void;
  claimStarterPack: (starterCards: Card[]) => void;
  getCards: () => Card[];
  getCardCount: () => number;
  reset: () => void;
}

export const useCardStore = create<CardStore>()(
  persist(
    (set, get) => ({
      cards: new Map(),
      starterPackClaimed: false,

      addCard: (card: Card) => {
        set((state) => {
          const newCards = new Map(state.cards);
          newCards.set(card.id, card);
          return { cards: newCards };
        });
      },

      removeCard: (cardId: string) => {
        set((state) => {
          const newCards = new Map(state.cards);
          newCards.delete(cardId);
          return { cards: newCards };
        });
      },

      claimStarterPack: (starterCards: Card[]) => {
        set((state) => {
          const newCards = new Map(state.cards);
          starterCards.forEach((card) => {
            newCards.set(card.id, card);
          });
          return {
            cards: newCards,
            starterPackClaimed: true,
          };
        });
      },

      getCards: () => {
        return Array.from(get().cards.values());
      },

      getCardCount: () => {
        return get().cards.size;
      },

      reset: () => {
        set({
          cards: new Map(),
          starterPackClaimed: false,
        });
      },
    }),
    {
      name: 'card-store',
      storage: createJSONStorage(() => AsyncStorage),
      // Custom serialize/deserialize for Map
      partialize: (state) => ({
        cards: Array.from(state.cards.entries()),
        starterPackClaimed: state.starterPackClaimed,
      }),
    }
  )
);
