/**
 * Trophy store
 * Tracks trophy progression and league tier
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface TrophyStore {
  // State
  count: number;
  seasonId: string;
  peakCount: number;
  protectionExpiry: number | null; // Demotion protection expiry timestamp

  // Actions
  applyDelta: (delta: number) => void;
  checkDemotionProtection: () => boolean;
  clearProtection: () => void;
  reset: () => void;
}

export const useTrophyStore = create<TrophyStore>()(
  persist(
    (set, get) => ({
      count: 0,
      seasonId: new Date().toISOString().split('T')[0], // YYYY-MM-DD
      peakCount: 0,
      protectionExpiry: null,

      applyDelta: (delta: number) => {
        set((state) => {
          const newCount = Math.max(0, state.count + delta);
          const newPeak = Math.max(state.peakCount, newCount);

          return {
            count: newCount,
            peakCount: newPeak,
          };
        });
      },

      checkDemotionProtection: () => {
        const { protectionExpiry } = get();
        if (!protectionExpiry) return false;
        return protectionExpiry > Date.now();
      },

      clearProtection: () => {
        set({ protectionExpiry: null });
      },

      reset: () => {
        set({
          count: 0,
          seasonId: new Date().toISOString().split('T')[0],
          peakCount: 0,
          protectionExpiry: null,
        });
      },
    }),
    {
      name: 'trophy-store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
