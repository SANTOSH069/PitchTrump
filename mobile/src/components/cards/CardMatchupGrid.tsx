import React from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../../constants/theme';
import { Card, CardMatchup } from '@shared';

interface CardMatchupGridProps {
  playerMatchups: CardMatchup[];
  opponentMatchups: CardMatchup[];
  animatedProgress?: Animated.Value;
}

/**
 * Displays 3x3 grid of card matchups during battle
 * Shows player cards on bottom, opponent on top with score progression
 */
export const CardMatchupGrid: React.FC<CardMatchupGridProps> = ({
  playerMatchups,
  opponentMatchups,
  animatedProgress,
}) => {
  const getRarityColor = (rarity?: string): [string, string] => {
    const rarityColors: Record<string, [string, string]> = {
      COMMON: ['#64748B', '#475569'],
      RARE: [theme.colors.primaryBlue, '#0057FF'],
      EPIC: ['#7C3AED', '#6D28D9'],
      LEGENDARY: [theme.colors.gold, '#F59E0B'],
      ICONIC: ['#EC4899', '#DB2777'],
    };
    return rarityColors[rarity || 'COMMON'] || rarityColors.COMMON;
  };

  const renderCardCell = (matchup: CardMatchup | undefined, isOpponent: boolean) => {
    if (!matchup) {
      return (
        <View style={[styles.cellEmpty, isOpponent ? styles.cellOpponent : styles.cellPlayer]} />
      );
    }

    const [gradStart, gradEnd] = getRarityColor(matchup.card?.rarity);
    const isMVP = matchup.isMVP;

    return (
      <LinearGradient
        colors={[gradStart, gradEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.cell,
          isMVP && styles.cellMVP,
          isOpponent ? styles.cellOpponent : styles.cellPlayer,
        ]}
      >
        {/* MVP Badge */}
        {isMVP && (
          <View style={styles.mvpBadge}>
            <Text style={styles.mvpText}>MVP</Text>
          </View>
        )}

        {/* Card Icon/Name */}
        <Text style={styles.cardIcon}>
          {matchup.card?.role === 'BATSMAN' ? '🏏' : '⚾'}
        </Text>

        {/* Power Display */}
        <Text style={styles.powerDisplay}>{matchup.card?.baseStats.power || 0}</Text>

        {/* Score Breakdown */}
        <View style={styles.scoreContainer}>
          <View style={styles.scoreLabel}>
            <Text style={styles.scoreLabelText}>Base</Text>
            <Text style={styles.scoreValue}>{matchup.basePower}</Text>
          </View>
          <View style={styles.scoreLabel}>
            <Text style={styles.scoreLabelText}>Mod</Text>
            <Text style={styles.scoreValue}>+{matchup.modifiers}</Text>
          </View>
        </View>

        {/* Final Score */}
        <View style={styles.finalScoreBadge}>
          <Text style={styles.finalScoreText}>{matchup.finalScore}</Text>
        </View>
      </LinearGradient>
    );
  };

  return (
    <View style={styles.container}>
      {/* Opponent Cards (Top 3) */}
      <View style={styles.gridSection}>
        <Text style={[theme.typography.small, styles.sectionLabel]}>
          ⚔️ Opponent
        </Text>
        <View style={styles.row}>
          {[0, 1, 2].map((idx) => (
            <View key={`opponent-${idx}`} style={styles.cellWrapper}>
              {renderCardCell(opponentMatchups[idx], true)}
            </View>
          ))}
        </View>
      </View>

      {/* Divider with VS */}
      <View style={styles.divider}>
        <View style={styles.dividerLine} />
        <Text style={styles.vsText}>VS</Text>
        <View style={styles.dividerLine} />
      </View>

      {/* Player Cards (Bottom 3) */}
      <View style={styles.gridSection}>
        <Text style={[theme.typography.small, styles.sectionLabel]}>
          🏆 You
        </Text>
        <View style={styles.row}>
          {[0, 1, 2].map((idx) => (
            <View key={`player-${idx}`} style={styles.cellWrapper}>
              {renderCardCell(playerMatchups[idx], false)}
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    padding: theme.spacing.md,
  },
  gridSection: {
    marginVertical: theme.spacing.md,
  },
  sectionLabel: {
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  cellWrapper: {
    flex: 1,
    aspectRatio: 1,
  },
  cell: {
    flex: 1,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.xs,
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    overflow: 'hidden',
  },
  cellEmpty: {
    flex: 1,
    borderRadius: theme.borderRadius.md,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  cellOpponent: {
    borderTopColor: theme.colors.gold,
  },
  cellPlayer: {
    borderBottomColor: theme.colors.accentCyan,
  },
  cellMVP: {
    borderColor: theme.colors.gold,
    shadowColor: theme.colors.gold,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 6,
    elevation: 8,
  },
  mvpBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: theme.colors.gold,
    paddingHorizontal: theme.spacing.xs,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.full,
    zIndex: 10,
  },
  mvpText: {
    color: '#000',
    fontSize: 9,
    fontWeight: '700',
  },
  cardIcon: {
    fontSize: 20,
  },
  powerDisplay: {
    color: theme.colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  scoreContainer: {
    flexDirection: 'row',
    gap: theme.spacing.xs,
    justifyContent: 'center',
  },
  scoreLabel: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 3,
    minWidth: 32,
    alignItems: 'center',
  },
  scoreLabelText: {
    color: theme.colors.textSecondary,
    fontSize: 8,
    fontWeight: '600',
  },
  scoreValue: {
    color: theme.colors.textPrimary,
    fontSize: 10,
    fontWeight: '700',
  },
  finalScoreBadge: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  finalScoreText: {
    color: theme.colors.textPrimary,
    fontSize: 11,
    fontWeight: '700',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: theme.spacing.md,
    gap: theme.spacing.md,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(0, 212, 255, 0.3)',
  },
  vsText: {
    color: theme.colors.accentCyan,
    fontSize: 12,
    fontWeight: '700',
    paddingHorizontal: theme.spacing.sm,
  },
});
