/**
 * User and authentication types
 */

export enum LeagueTier {
  SILVER = 'SILVER',
  GOLD = 'GOLD',
  PLATINUM = 'PLATINUM',
  DIAMOND = 'DIAMOND',
  LEGEND = 'LEGEND',
}

export interface User {
  id: string;
  email?: string;
  username: string;
  guestUuid?: string; // For guest-only users
  isGuest: boolean;
  isAuthenticated: boolean;
  profileImageUrl?: string;
  trophyCount: number;
  leagueTier: LeagueTier;
  coins: number;
  seasonId: string;
  peakTrophies: number;
  demoProtectionExpiry?: Date; // Trophy demotion protection
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthSession {
  userId: string;
  accessToken: string;
  refreshToken?: string;
  expiresAt: Date;
  isGuest: boolean;
}

export interface LeagueTierConfig {
  tier: LeagueTier;
  minTrophies: number;
  maxTrophies: number;
  multiplier: number; // Reward multiplier
  description: string;
}

export interface TrophyDelta {
  win: number; // +30
  loss: number; // -10
  mvp: number; // +5
  minFloor: number; // Cannot go below this
}
