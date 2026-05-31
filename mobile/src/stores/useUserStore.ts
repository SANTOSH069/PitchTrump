/**
 * User store
 * Persisted local state for user profile
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LeagueTier } from '@shared/types/user';
import { calculateLeagueTier, TROPHY_DELTA } from '@shared/constants/leagues';

interface UserStore {
  // State
  userId: string | null;
  username: string;
  trophyCount: number;
  leagueTier: LeagueTier;
  coins: number;
  peakTrophies: number;

  // Actions
  initialize: (
    userId: string,
    username: string,
    initialTrophies?: number
  ) => void;
  addTrophies: (delta: number) => void;
  addCoins: (amount: number) => void;
  setLeagueTier: (tier: LeagueTier) => void;
  reset: () => void;
}

const INITIAL_STATE = {
  userId: null,
  username: 'Player',
  trophyCount: 0,
  leagueTier: 'SILVER' as LeagueTier,
  coins: 0,
  peakTrophies: 0,
};

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      ...INITIAL_STATE,

      initialize: (userId: string, username: string, initialTrophies = 0) => {
        const tier = calculateLeagueTier(initialTrophies);
        set({
          userId,
          username,
          trophyCount: initialTrophies,
          leagueTier: tier,
          peakTrophies: initialTrophies,
        });
      },

      addTrophies: (delta: number) => {
        set((state) => {
          const newCount = Math.max(
            0,
            state.trophyCount + delta
          );
          const newTier = calculateLeagueTier(newCount);
          const newPeak = Math.max(state.peakTrophies, newCount);

          return {
            trophyCount: newCount,
            leagueTier: newTier,
            peakTrophies: newPeak,
          };
        });
      },

      addCoins: (amount: number) => {
        set((state) => ({
          coins: state.coins + amount,
        }));
      },

      setLeagueTier: (tier: LeagueTier) => {
        set({ leagueTier: tier });
      },

      reset: () => {
        set(INITIAL_STATE);
      },
    }),
    {
      name: 'user-store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
