/**
 * Ability resolver
 * Evaluates IF/THEN triggers and applies effects
 */

import { CardArchetype } from '../types/card';
import { MatchConditions, OverPhase } from '../types/match';

/**
 * Check if ability triggers are satisfied
 */
export const checkAbilityTriggers = (
  card: CardArchetype,
  conditions: MatchConditions
): boolean => {
  const triggers = card.ability.triggers;

  // All triggers must be satisfied (AND logic)
  return triggers.every((trigger) => {
    const { fieldName, operator, value } = trigger;

    switch (fieldName) {
      case 'pitch_type':
        if (operator === '==') return conditions.pitch === value;
        if (operator === '!=') return conditions.pitch !== value;
        break;

      case 'weather':
        if (operator === '==') return conditions.weather === value;
        if (operator === '!=') return conditions.weather !== value;
        break;

      case 'over_phase':
        // Over phase would be determined by context
        // For now, always true
        if (operator === '==') return true; // Simplified
        break;

      case 'opponent_role':
        // Would need opponent card context
        // For now, always true
        if (operator === '==') return true; // Simplified
        break;
    }

    return false;
  });
};

/**
 * Calculate ability bonus if triggered
 */
export const calculateAbilityBonus = (
  card: CardArchetype,
  conditions: MatchConditions
): number => {
  if (!checkAbilityTriggers(card, conditions)) {
    return 0;
  }

  // Sum up all effect modifiers
  let bonus = 0;
  card.ability.effects.forEach((effect) => {
    if (effect.stat === 'power') {
      if (effect.modifierType === 'absolute') {
        bonus += effect.modifierValue;
      } else if (effect.modifierType === 'percentage') {
        bonus += Math.round(
          (card.baseStats.power * effect.modifierValue) / 100
        );
      }
    }
  });

  return bonus;
};

/**
 * Calculate weakness penalty if triggered
 */
export const calculateWeaknessPenalty = (
  card: CardArchetype,
  conditions: MatchConditions
): number => {
  if (
    !card.weakness.triggers.every((trigger) => {
      const { fieldName, operator, value } = trigger;

      switch (fieldName) {
        case 'pitch_type':
          if (operator === '==') return conditions.pitch === value;
          break;
        case 'weather':
          if (operator === '==') return conditions.weather === value;
          break;
      }
      return false;
    })
  ) {
    return 0;
  }

  // Sum up all penalty modifiers
  let penalty = 0;
  card.weakness.penalties.forEach((effect) => {
    if (effect.stat === 'power') {
      if (effect.modifierType === 'absolute') {
        penalty += effect.modifierValue;
      } else if (effect.modifierType === 'percentage') {
        penalty += Math.round(
          (card.baseStats.power * effect.modifierValue) / 100
        );
      }
    }
  });

  return penalty;
};
