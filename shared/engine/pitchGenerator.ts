/**
 * Pitch generator
 * Deterministic weighted random pitch selection
 */

import { PitchType } from '../types/match';
import { SeededRandom } from './seededRandom';

export const PITCH_WEIGHTS = {
  [PitchType.FLAT]: 0.25,
  [PitchType.GREEN]: 0.2,
  [PitchType.TURNING]: 0.2,
  [PitchType.BOUNCY]: 0.2,
  [PitchType.DUSTY]: 0.15,
};

/**
 * Generate a pitch type from weighted distribution
 */
export const generatePitch = (rng: SeededRandom): PitchType => {
  const random = rng.next();
  let cumulative = 0;

  for (const [pitch, weight] of Object.entries(PITCH_WEIGHTS)) {
    cumulative += weight;
    if (random < cumulative) {
      return pitch as PitchType;
    }
  }

  return PitchType.FLAT; // Fallback
};

/**
 * Get all available pitch types
 */
export const getPitchTypes = (): PitchType[] => {
  return Object.keys(PITCH_WEIGHTS) as PitchType[];
};
