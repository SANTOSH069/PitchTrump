/**
 * Score calculator
 * Final score formula from PRD §5
 */

import {
  CardArchetype,
  CardRole,
} from '../types/card';
import {
  MatchConditions,
  OverPhase,
  PitchType,
  Weather,
} from '../types/match';
import { getWeatherEffect, getPitchWeatherCompatibility } from '../constants/weather';
import { getVenueModifier } from '../constants/stadiums';
import { SeededRandom } from './seededRandom';

/**
 * Calculate final power score for a card in match conditions
 *
 * Formula:
 * Final Score = BasePower + PitchMod + WeatherMod + VenueMod
 *             + AbilityBonus - WeaknessPenalty + SeededVariance(±5)
 *
 * Minimum: 0 (scores cannot be negative)
 */
export const calculateCardScore = (
  card: CardArchetype,
  conditions: MatchConditions,
  abilityBonus: number = 0,
  weaknessPenalty: number = 0,
  rng: SeededRandom
): number => {
  // Base power
  let score = card.baseStats.power;

  // Pitch modifier
  const pitchMod = getPitchModifier(card, conditions.pitch);
  score += pitchMod;

  // Weather modifier
  const weatherMod = getWeatherModifier(card, conditions.weather);
  score += weatherMod;

  // Venue modifier
  const venueMod = getVenueModifier(conditions.stadium, conditions.pitch);
  score = score * venueMod;

  // Ability bonus (triggered by conditions)
  score += abilityBonus;

  // Weakness penalty
  score -= weaknessPenalty;

  // Seeded variance (-5 to +5)
  const variance = rng.variance(5);
  score += variance;

  // Floor at 0
  return Math.max(0, Math.round(score));
};

/**
 * Get pitch modifier for a card
 */
const getPitchModifier = (
  card: CardArchetype,
  pitch: PitchType
): number => {
  // Ability: role-specific pitch advantages
  if (
    card.role === CardRole.BATSMAN &&
    card.ability.triggers.some(
      (t) => t.fieldName === 'pitch_type' && t.value === pitch
    )
  ) {
    const effect = card.ability.effects.find(
      (e) => e.modifierType === 'absolute'
    );
    return effect?.modifierValue || 0;
  }

  // Weakness: pitch disadvantages
  if (
    card.weakness.triggers.some(
      (t) => t.fieldName === 'pitch_type' && t.value === pitch
    )
  ) {
    const penalty = card.weakness.penalties.find(
      (e) => e.modifierType === 'absolute'
    );
    return -(penalty?.modifierValue || 0);
  }

  return 0;
};

/**
 * Get weather modifier for a card
 */
const getWeatherModifier = (
  card: CardArchetype,
  weather: Weather
): number => {
  const weatherEffect = getWeatherEffect(weather);

  if (
    card.ability.triggers.some(
      (t) => t.fieldName === 'weather' && t.value === weather
    )
  ) {
    const effect = card.ability.effects.find(
      (e) => e.stat === 'power'
    );
    if (effect?.modifierType === 'percentage') {
      return Math.round(
        (card.baseStats.power * effect.modifierValue) / 100
      );
    }
  }

  if (
    card.weakness.triggers.some(
      (t) => t.fieldName === 'weather' && t.value === weather
    )
  ) {
    const penalty = card.weakness.penalties.find(
      (e) => e.stat === 'power'
    );
    if (penalty?.modifierType === 'percentage') {
      return -Math.round(
        (card.baseStats.power * penalty.modifierValue) / 100
      );
    }
  }

  return 0;
};

/**
 * Calculate matchup score (batsman vs bowler)
 * Returns modifier to apply
 */
export const getMatchupModifier = (
  batsman: CardArchetype,
  bowler: CardArchetype
): number => {
  // Base matchup: batsmen have inherent advantage
  let modifier = 5;

  // Role compatibility bonuses
  if (batsman.role === CardRole.ALL_ROUNDER) {
    modifier += 2; // All-rounders slightly better against bowlers
  }

  if (bowler.role === CardRole.ALL_ROUNDER) {
    modifier -= 1; // But if bowler is all-rounder, less advantage
  }

  return modifier;
};
