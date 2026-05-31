/**
 * Shared card types for IPL Top Trumps
 * Used by both mobile and backend
 */

export enum CardRole {
  BATSMAN = 'BATSMAN',
  BOWLER = 'BOWLER',
  ALL_ROUNDER = 'ALL_ROUNDER',
}

export enum CardRarity {
  COMMON = 'COMMON',
  RARE = 'RARE',
  EPIC = 'EPIC',
  LEGENDARY = 'LEGENDARY',
  ICONIC = 'ICONIC',
}

export enum CardTeam {
  MI = 'MI',
  CSK = 'CSK',
  RCB = 'RCB',
  KKR = 'KKR',
  RR = 'RR',
  GT = 'GT',
  SRH = 'SRH',
  DC = 'DC',
}

export interface TriggerCondition {
  fieldName: string; // 'pitch_type', 'weather', 'over_phase', 'opponent_role'
  operator: '==' | '!=' | '>' | '<' | 'in' | 'not_in';
  value: string | string[] | number;
}

export interface EffectType {
  stat: 'power' | 'sr' | 'economy' | 'average'; // Stats affected
  modifierValue: number; // +15, -10, etc.
  modifierType: 'absolute' | 'percentage';
}

export interface CardAbility {
  id: string;
  name: string;
  description: string; // Human-readable: "If pitch == Flat, then SR +15"
  triggers: TriggerCondition[]; // AND conditions
  effects: EffectType[]; // Applied if triggers match
}

export interface CardWeakness {
  id: string;
  name: string;
  description: string; // "SR -20 on Green Pitch"
  triggers: TriggerCondition[];
  penalties: EffectType[];
}

export interface VenueCompatibility {
  stadiumId: string;
  compatibilityScore: number; // 1-5 (1=weak, 5=excellent)
}

export interface CardArchetype {
  id: string;
  name: string;
  role: CardRole;
  team: CardTeam;
  description: string;
  baseStats: {
    power: number; // 0-100, overall strength
    runs: number; // Raw runs stat
    strikeRate: number; // Raw SR
    wickets?: number; // For bowlers
    economy?: number; // For bowlers
    average?: number; // Average runs per innings
  };
  rarity: CardRarity;
  ability: CardAbility;
  weakness: CardWeakness;
  venueCompatibilities: VenueCompatibility[];
  imageUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Card {
  id: string;
  archetypeId: string;
  archetype?: CardArchetype;
  ownerId: string;
  rarity: CardRarity;
  acquiredAt: Date;
  isStarcard?: boolean; // For legendary/iconic effects
}

export interface Deck {
  id: string;
  userId: string;
  name: string;
  cardIds: string[]; // 11 cards total: 5 batsmen, 3 bowlers, 1 all-rounder, 1 captain (Phase 2), 1 impact player (Phase 2)
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const DECK_SIZE = 9; // Phase 1: 5 batsmen + 3 bowlers + 1 all-rounder
export const BATSMEN_REQUIRED = 5;
export const BOWLERS_REQUIRED = 3;
export const ALL_ROUNDERS_REQUIRED = 1;
