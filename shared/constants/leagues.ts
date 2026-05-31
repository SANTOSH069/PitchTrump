/**
 * League tier configurations and thresholds
 * From PRD §12
 */

import { LeagueTier, LeagueTierConfig, TrophyDelta } from '../types/user';

export const LEAGUE_TIERS: Record<LeagueTier, LeagueTierConfig> = {
  [LeagueTier.SILVER]: {
    tier: LeagueTier.SILVER,
    minTrophies: 0,
    maxTrophies: 500,
    multiplier: 1.0,
    description: 'Entry level - learn the game',
  },
  [LeagueTier.GOLD]: {
    tier: LeagueTier.GOLD,
    minTrophies: 500,
    maxTrophies: 1500,
    multiplier: 1.2,
    description: 'Intermediate - solid strategy',
  },
  [LeagueTier.PLATINUM]: {
    tier: LeagueTier.PLATINUM,
    minTrophies: 1500,
    maxTrophies: 3000,
    multiplier: 1.5,
    description: 'Advanced - master player',
  },
  [LeagueTier.DIAMOND]: {
    tier: LeagueTier.DIAMOND,
    minTrophies: 3000,
    maxTrophies: 5000,
    multiplier: 2.0,
    description: 'Elite - legendary strategy',
  },
  [LeagueTier.LEGEND]: {
    tier: LeagueTier.LEGEND,
    minTrophies: 5000,
    maxTrophies: Infinity,
    multiplier: 2.5,
    description: 'Immortal - master of Top Trumps',
  },
};

/**
 * Trophy delta configuration
 * From PRD §12
 */
export const TROPHY_DELTA: TrophyDelta = {
  win: 30,
  loss: -10,
  mvp: 5,
  minFloor: 0, // Trophies cannot go below 0
};

/**
 * Demotion protection duration (days)
 * Phase 1: No demotion protection yet
 */
export const DEMOTION_PROTECTION_DAYS = 0;

export const calculateLeagueTier = (trophies: number): LeagueTier => {
  if (trophies >= 5000) return LeagueTier.LEGEND;
  if (trophies >= 3000) return LeagueTier.DIAMOND;
  if (trophies >= 1500) return LeagueTier.PLATINUM;
  if (trophies >= 500) return LeagueTier.GOLD;
  return LeagueTier.SILVER;
};

export const shouldPromoteTier = (
  currentTier: LeagueTier,
  trophies: number
): LeagueTier | null => {
  const newTier = calculateLeagueTier(trophies);
  if (newTier !== currentTier) {
    return newTier;
  }
  return null;
};

export const getRewardMultiplier = (tier: LeagueTier): number => {
  return LEAGUE_TIERS[tier]?.multiplier ?? 1.0;
};
