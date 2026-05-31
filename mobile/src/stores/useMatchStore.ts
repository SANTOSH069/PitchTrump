/**
 * Match store
 * Ephemeral state for current match (NOT persisted)
 */

import { create } from 'zustand';
import { MatchConditions, MatchSimulationState } from '@shared/types/match';
import { PitchType, Weather } from '@shared/types/match';

interface MatchStore {
  // State
  currentMatch: {
    conditions?: MatchConditions;
    playerDeckId?: string;
    opponentDeckId?: string;
    scores?: { player: number; opponent: number };
    phase: 'setup' | 'simulating' | 'complete';
  } | null;
  isSimulating: boolean;
  simulationProgress: number; // 0-100
  commentary: string;

  // Actions
  startMatch: (
    playerDeckId: string,
    conditions: MatchConditions
  ) => void;
  setConditions: (conditions: MatchConditions) => void;
  setSimulating: (isSimulating: boolean) => void;
  setSimulationProgress: (progress: number) => void;
  setCommentary: (text: string) => void;
  completeMatch: (scores: {
    player: number;
    opponent: number;
  }) => void;
  clearMatch: () => void;
}

export const useMatchStore = create<MatchStore>((set) => ({
  currentMatch: null,
  isSimulating: false,
  simulationProgress: 0,
  commentary: '',

  startMatch: (playerDeckId: string, conditions: MatchConditions) => {
    set({
      currentMatch: {
        playerDeckId,
        conditions,
        phase: 'setup',
      },
    });
  },

  setConditions: (conditions: MatchConditions) => {
    set((state) => ({
      currentMatch: state.currentMatch
        ? { ...state.currentMatch, conditions }
        : null,
    }));
  },

  setSimulating: (isSimulating: boolean) => {
    set({ isSimulating });
  },

  setSimulationProgress: (progress: number) => {
    set({ simulationProgress: progress });
  },

  setCommentary: (text: string) => {
    set({ commentary: text });
  },

  completeMatch: (scores: { player: number; opponent: number }) => {
    set((state) => ({
      currentMatch: state.currentMatch
        ? {
            ...state.currentMatch,
            scores,
            phase: 'complete',
          }
        : null,
    }));
  },

  clearMatch: () => {
    set({
      currentMatch: null,
      isSimulating: false,
      simulationProgress: 0,
      commentary: '',
    });
  },
}));
