import React from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../../constants/theme';

interface ArenaDisplayProps {
  stadiumName: string;
  pitch: string;
  weather: string;
  capacity: number;
}

/**
 * Displays the battle arena with stadium visuals
 * Renders a 3x3 grid layout for player vs opponent cards
 */
export const ArenaDisplay: React.FC<ArenaDisplayProps> = ({
  stadiumName,
  pitch,
  weather,
  capacity,
}) => {
  return (
    <View style={styles.container}>
      {/* Stadium Header */}
      <LinearGradient
        colors={[theme.colors.primaryBlue, theme.colors.accentCyan]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <Text style={[theme.typography.heading, styles.stadiumName]}>
          {stadiumName}
        </Text>
        <View style={styles.conditionsRow}>
          <View style={styles.conditionBadge}>
            <Text style={theme.typography.small}>🌾 {pitch}</Text>
          </View>
          <View style={styles.conditionBadge}>
            <Text style={theme.typography.small}>🌤️ {weather}</Text>
          </View>
          <View style={styles.conditionBadge}>
            <Text style={theme.typography.small}>📍 {capacity}k</Text>
          </View>
        </View>
      </LinearGradient>

      {/* Arena Grid (3 columns x 3 rows visualization) */}
      <View style={styles.gridContainer}>
        {/* Grid background with alternating colors */}
        <LinearGradient
          colors={['rgba(0, 212, 255, 0.15)', 'rgba(0, 87, 255, 0.15)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gridBackground}
        >
          {/* Opponent Cards (Top 3 positions) */}
          <View style={styles.row}>
            <View style={[styles.gridCell, styles.opponentCell]} />
            <View style={[styles.gridCell, styles.opponentCell]} />
            <View style={[styles.gridCell, styles.opponentCell]} />
          </View>

          {/* Middle Row (spacer) */}
          <View style={styles.spacerRow} />

          {/* Player Cards (Bottom 3 positions) */}
          <View style={styles.row}>
            <View style={[styles.gridCell, styles.playerCell]} />
            <View style={[styles.gridCell, styles.playerCell]} />
            <View style={[styles.gridCell, styles.playerCell]} />
          </View>
        </LinearGradient>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    marginVertical: theme.spacing.md,
  },
  header: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },
  stadiumName: {
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  conditionsRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    flexWrap: 'wrap',
  },
  conditionBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  gridContainer: {
    aspectRatio: 1,
    overflow: 'hidden',
  },
  gridBackground: {
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    flex: 1,
  },
  gridCell: {
    width: '28%',
    aspectRatio: 1,
    borderRadius: theme.borderRadius.md,
    borderWidth: 2,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  opponentCell: {
    borderColor: theme.colors.gold,
    backgroundColor: 'rgba(255, 195, 0, 0.05)',
  },
  playerCell: {
    borderColor: theme.colors.accentCyan,
    backgroundColor: 'rgba(0, 212, 255, 0.05)',
  },
  spacerRow: {
    height: theme.spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
