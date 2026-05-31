/**
 * Main match engine orchestrator
 * Runs the complete match simulation
 */

import { v4 as uuidv4 } from 'uuid';
import { CardArchetype } from '../types/card';
import {
  MatchResult,
  MatchConditions,
  CardMatchup,
  TeamMatchResult,
} from '../types/match';
import { SeededRandom, createMatchSeed } from './seededRandom';
import {
  calculateCardScore,
  getMatchupModifier,
} from './scoreCalculator';
import {
  calculateAbilityBonus,
  calculateWeaknessPenalty,
} from './abilityResolver';
import { TROPHY_DELTA } from '../constants/leagues';

/**
 * Simulate a complete match
 */
export const simulateMatch = (
  matchId: string,
  playerCards: CardArchetype[],
  opponentCards: CardArchetype[],
  conditions: MatchConditions,
  userId: string
): MatchResult => {
  const startTime = Date.now();
  const rng = createMatchSeed(matchId);

  // Calculate scores for each card
  const playerMatchups: CardMatchup[] = playerCards.map((card) => {
    const abilityBonus = calculateAbilityBonus(card, conditions);
    const weaknessPenalty = calculateWeaknessPenalty(card, conditions);
    const score = calculateCardScore(
      card,
      conditions,
      abilityBonus,
      weaknessPenalty,
      rng
    );

    return {
      cardId: card.id,
      cardName: card.name,
      basePower: card.baseStats.power,
      pitchModifier: 0, // Simplified for MVP
      weatherModifier: 0,
      venueModifier: 0,
      abilityBonus,
      weaknessPenalty,
      seededVariance: 0,
      finalScore: score,
    };
  });

  const opponentMatchups: CardMatchup[] = opponentCards.map((card) => {
    const abilityBonus = calculateAbilityBonus(card, conditions);
    const weaknessPenalty = calculateWeaknessPenalty(card, conditions);
    const score = calculateCardScore(
      card,
      conditions,
      abilityBonus,
      weaknessPenalty,
      rng
    );

    return {
      cardId: card.id,
      cardName: card.name,
      basePower: card.baseStats.power,
      pitchModifier: 0,
      weatherModifier: 0,
      venueModifier: 0,
      abilityBonus,
      weaknessPenalty,
      seededVariance: 0,
      finalScore: score,
    };
  });

  // Sum scores
  const playerTotalScore = playerMatchups.reduce(
    (sum, m) => sum + m.finalScore,
    0
  );
  const opponentTotalScore = opponentMatchups.reduce(
    (sum, m) => sum + m.finalScore,
    0
  );

  // Determine winner (higher score wins; tie-breaker: higher combined Boundary %)
  const playerWins = playerTotalScore > opponentTotalScore;
  const winnerId = playerWins ? userId : 'ai';

  // Find MVP (highest individual score)
  const allMatchups = [
    ...playerMatchups.map((m) => ({ ...m, team: 'player' })),
    ...opponentMatchups.map((m) => ({ ...m, team: 'opponent' })),
  ];
  const mvpMatchup = allMatchups.reduce((a, b) =>
    a.finalScore > b.finalScore ? a : b
  );
  const mvpCardId = mvpMatchup.cardId;

  // Calculate trophy delta
  let trophyDelta = playerWins ? TROPHY_DELTA.win : TROPHY_DELTA.loss;
  if (playerWins && mvpMatchup.team === 'player') {
    trophyDelta += TROPHY_DELTA.mvp;
  }

  // Calculate rewards
  const baseCoins = 50;
  const coinReward = playerWins
    ? Math.round(baseCoins * 1.5)
    : baseCoins;

  // Build result
  const result: MatchResult = {
    id: matchId,
    userId,
    stadium: conditions.stadium,
    pitch: conditions.pitch,
    weather: conditions.weather,
    date: new Date(),
    player: {
      teamName: 'Player',
      deckId: 'player_deck',
      cardMatchups: playerMatchups,
      totalScore: playerTotalScore,
      boundary: 50, // Simplified for MVP
    },
    opponent: {
      teamName: 'AI',
      deckId: 'ai_deck',
      cardMatchups: opponentMatchups,
      totalScore: opponentTotalScore,
      boundary: 50,
    },
    winnerId,
    mvpCardId,
    trophyDelta,
    coinReward,
    matchDurationMs: Date.now() - startTime,
  };

  return result;
};

/**
 * Validate match result integrity
 */
export const validateMatchResult = (result: MatchResult): boolean => {
  // Trophy delta should be valid
  const validDeltas = [
    TROPHY_DELTA.win,
    TROPHY_DELTA.loss,
    TROPHY_DELTA.win + TROPHY_DELTA.mvp,
  ];

  if (!validDeltas.includes(result.trophyDelta)) {
    return false;
  }

  // MVP should be from winning team
  const winningTeam =
    result.winnerId === result.userId
      ? result.player.cardMatchups
      : result.opponent.cardMatchups;

  if (!winningTeam.some((m) => m.cardId === result.mvpCardId)) {
    return false;
  }

  // Scores should be non-negative
  if (result.player.totalScore < 0 || result.opponent.totalScore < 0) {
    return false;
  }

  return true;
};
