import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../../constants/theme';
import { Stadium } from '@shared';

interface StadiumSelectorProps {
  stadiums: Stadium[];
  selectedStadiumId?: string;
  onStadiumSelect: (stadium: Stadium) => void;
}

/**
 * Stadium/Arena selector showing locked/unlocked stadiums
 * Displays as a horizontal scrollable grid with visual locks
 */
export const StadiumSelector: React.FC<StadiumSelectorProps> = ({
  stadiums,
  selectedStadiumId,
  onStadiumSelect,
}) => {
  return (
    <View style={styles.container}>
      <Text style={[theme.typography.subheading, styles.title]}>
        Select Stadium
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {stadiums.map((stadium, idx) => {
          const isSelected = selectedStadiumId === stadium.id;
          const isLocked = stadium.isLocked;

          return (
            <TouchableOpacity
              key={stadium.id}
              disabled={isLocked}
              onPress={() => !isLocked && onStadiumSelect(stadium)}
              activeOpacity={isLocked ? 1 : 0.7}
            >
              <LinearGradient
                colors={
                  isLocked
                    ? ['#374151', '#1F2937']
                    : isSelected
                    ? [theme.colors.accentCyan, theme.colors.primaryBlue]
                    : [theme.colors.cardSurface, '#0F172A']
                }
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[
                  styles.stadiumCard,
                  isSelected && styles.stadiumCardSelected,
                ]}
              >
                {/* Arena Number/Name */}
                <Text style={styles.arenaLabel}>Arena {idx + 1}</Text>

                {/* Stadium Name */}
                <Text style={styles.stadiumName} numberOfLines={2}>
                  {stadium.name}
                </Text>

                {/* Stats Row */}
                <View style={styles.statsRow}>
                  <View style={styles.stat}>
                    <Text style={styles.statLabel}>📏</Text>
                    <Text style={styles.statValue}>{stadium.boundaryLength}m</Text>
                  </View>
                  <View style={styles.stat}>
                    <Text style={styles.statLabel}>📍</Text>
                    <Text style={styles.statValue}>{stadium.altitude}m</Text>
                  </View>
                </View>

                {/* Capacity */}
                <View style={styles.capacityBadge}>
                  <Text style={styles.capacityText}>
                    {stadium.capacity}k capacity
                  </Text>
                </View>

                {/* Lock Indicator */}
                {isLocked && (
                  <View style={styles.lockOverlay}>
                    <Text style={styles.lockIcon}>🔒</Text>
                    <Text style={styles.lockText}>Locked</Text>
                  </View>
                )}
              </LinearGradient>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: theme.spacing.lg,
  },
  title: {
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.md,
    marginHorizontal: theme.spacing.md,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.md,
    paddingRight: theme.spacing.md,
  },
  stadiumCard: {
    width: 140,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  stadiumCardSelected: {
    borderColor: theme.colors.accentCyan,
    shadowColor: theme.colors.accentCyan,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  arenaLabel: {
    color: theme.colors.accentCyan,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: theme.spacing.xs,
  },
  stadiumName: {
    color: theme.colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: theme.spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  stat: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statLabel: {
    fontSize: 12,
  },
  statValue: {
    color: theme.colors.textSecondary,
    fontSize: 11,
    fontWeight: '500',
  },
  capacityBadge: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
  },
  capacityText: {
    color: theme.colors.textSecondary,
    fontSize: 10,
    fontWeight: '600',
    textAlign: 'center',
  },
  lockOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: theme.borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lockIcon: {
    fontSize: 32,
    marginBottom: theme.spacing.xs,
  },
  lockText: {
    color: theme.colors.textPrimary,
    fontSize: 12,
    fontWeight: '600',
  },
});
