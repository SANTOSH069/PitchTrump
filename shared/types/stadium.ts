/**
 * Stadium types
 */

export interface StadiumModifier {
  pitch: string; // Pitch type this modifier applies to
  multiplier: number; // e.g., 1.1 = +10%
}

export interface Stadium {
  id: string;
  name: string;
  city: string;
  capacity: number;
  boundaryLength: number; // meters (e.g., 80m)
  altitude: number; // meters
  imageUrl?: string;
  modifiers: StadiumModifier[];
  isLocked: boolean; // Phase 1: only Vizag unlocked
  unlockedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface VenueModifierData {
  stadiumId: string;
  pitchType: string;
  powerMultiplier: number;
}
