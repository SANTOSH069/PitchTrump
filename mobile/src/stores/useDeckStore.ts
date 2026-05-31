/**
 * Deck store
 * User's decks (persisted)
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  Deck,
  BATSMEN_REQUIRED,
  BOWLERS_REQUIRED,
  ALL_ROUNDERS_REQUIRED,
} from '@shared/types/card';

interface DeckStore {
  // State
  decks: Map<string, Deck>;
  activeDeckId: string | null;

  // Actions
  createDeck: (name: string) => Deck;
  updateDeck: (deckId: string, updatedDeck: Partial<Deck>) => void;
  deleteDeck: (deckId: string) => void;
  setActiveDeck: (deckId: string) => void;
  getActiveDeck: () => Deck | null;
  validateDeck: (deck: Deck) => { valid: boolean; errors: string[] };
  reset: () => void;
}

export const useDeckStore = create<DeckStore>()(
  persist(
    (set, get) => ({
      decks: new Map(),
      activeDeckId: null,

      createDeck: (name: string) => {
        const newDeck: Deck = {
          id: `deck_${Date.now()}`,
          userId: 'current_user', // Will be populated from auth store
          name,
          cardIds: [],
          isActive: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        set((state) => {
          const newDecks = new Map(state.decks);
          newDecks.set(newDeck.id, newDeck);
          return { decks: newDecks };
        });

        return newDeck;
      },

      updateDeck: (deckId: string, updatedDeck: Partial<Deck>) => {
        set((state) => {
          const newDecks = new Map(state.decks);
          const existing = newDecks.get(deckId);
          if (existing) {
            newDecks.set(deckId, {
              ...existing,
              ...updatedDeck,
              updatedAt: new Date(),
            });
          }
          return { decks: newDecks };
        });
      },

      deleteDeck: (deckId: string) => {
        set((state) => {
          const newDecks = new Map(state.decks);
          newDecks.delete(deckId);
          const newActiveDeckId =
            state.activeDeckId === deckId
              ? null
              : state.activeDeckId;
          return {
            decks: newDecks,
            activeDeckId: newActiveDeckId,
          };
        });
      },

      setActiveDeck: (deckId: string) => {
        set({ activeDeckId: deckId });
      },

      getActiveDeck: () => {
        const { activeDeckId, decks } = get();
        return activeDeckId ? decks.get(activeDeckId) || null : null;
      },

      validateDeck: (deck: Deck) => {
        const errors: string[] = [];

        if (deck.cardIds.length !== 9) {
          errors.push(
            `Deck must have exactly 9 cards, got ${deck.cardIds.length}`
          );
        }

        // Additional validation would check card roles here
        // For now, just check count

        return {
          valid: errors.length === 0,
          errors,
        };
      },

      reset: () => {
        set({
          decks: new Map(),
          activeDeckId: null,
        });
      },
    }),
    {
      name: 'deck-store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
