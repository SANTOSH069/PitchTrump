/**
 * Match and game state types
 */

export enum PitchType {
  FLAT = 'FLAT',
  GREEN = 'GREEN',
  TURNING = 'TURNING',
  BOUNCY = 'BOUNCY',
  DUSTY = 'DUSTY',
}

export enum Weather {
  SUNNY = 'SUNNY',
  CLOUDY = 'CLOUDY',
  RAINY = 'RAINY',
  HUMID = 'HUMID',
  DEW = 'DEW',
}

export enum OverPhase {
  POWERPLAY = 'POWERPLAY', // Overs 1-6
  MIDDLE = 'MIDDLE', // Overs 7-15
  DEATH = 'DEATH', // Overs 16-20
}

export interface MatchConditions {
  pitch: PitchType;
  weather: Weather;
  stadium: string; // stadium_id
  date: Date;
}

export interface CardMatchup {
  cardId: string;
  cardName: string;
  basePower: number;
  pitchModifier: number;
  weatherModifier: number;
  venueModifier: number;
  abilityBonus: number;
  weaknessPenalty: number;
  seededVariance: number;
  finalScore: number;
  mvp?: boolean;
}

export interface TeamMatchResult {
  teamName: string; // "Player" or "AI"
  deckId: string;
  cardMatchups: CardMatchup[];
  totalScore: number;
  boundary: number; // Aggregate boundary percentage for tie-breaking
}

export interface MatchResult {
  id: string; // UUID, acts as seed
  userId: string;
  stadium: string;
  pitch: PitchType;
  weather: Weather;
  date: Date;
  player: TeamMatchResult;
  opponent: TeamMatchResult;
  winnerId: string; // user_id or 'ai'
  mvpCardId: string;
  trophyDelta: number; // +30, -10, +5 for MVP
  coinReward: number;
  cardReward?: {
    archetypeId: string;
    rarity: string;
  };
  matchDurationMs: number;
  isOfflineSync?: boolean; // Synced from offline after coming online
  syncedAt?: Date;
}

export interface MatchSimulationState {
  currentPhase: 'setup' | 'simulating' | 'complete';
  isSimulating: boolean;
  progress: number; // 0-100
  message: string; // Commentary
}
