import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../../constants/theme';
import { CardArchetype } from '@shared';

interface DeckSelectorProps {
  cards: CardArchetype[];
  onCardSelect: (card: CardArchetype) => void;
  selectedCardId?: string;
}

/**
 * Horizontal card selector bar at bottom of battle screen
 * Shows deck cards with rarity colors and allows selection
 */
export const DeckSelector: React.FC<DeckSelectorProps> = ({
  cards,
  onCardSelect,
  selectedCardId,
}) => {
  const getRarityColor = (rarity: string) => {
    const rarityColors: Record<string, [string, string]> = {
      COMMON: [theme.colors.cardSurface, '#64748B'],
      RARE: [theme.colors.primaryBlue, '#0057FF'],
      EPIC: ['#7C3AED', '#6D28D9'],
      LEGENDARY: [theme.colors.gold, '#F59E0B'],
      ICONIC: ['#EC4899', '#DB2777'],
    };
    return rarityColors[rarity] || rarityColors.COMMON;
  };

  return (
    <View style={styles.container}>
      <Text style={[theme.typography.small, styles.label]}>Your Deck</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
      >
        {cards.map((card) => {
          const [gradStart, gradEnd] = getRarityColor(card.rarity);
          const isSelected = selectedCardId === card.id;

          return (
            <TouchableOpacity
              key={card.id}
              onPress={() => onCardSelect(card)}
              activeOpacity={0.7}
            >
              <LinearGradient
                colors={[gradStart, gradEnd]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[
                  styles.cardContainer,
                  isSelected && styles.cardContainerSelected,
                ]}
              >
                {/* Card Mini View */}
                <View style={styles.cardContent}>
                  {/* Role Icon */}
                  <Text style={styles.roleIcon}>
                    {card.role === 'BATSMAN' ? '🏏' : '⚾'}
                  </Text>

                  {/* Power Badge */}
                  <View style={styles.powerBadge}>
                    <Text style={styles.powerText}>{card.baseStats.power}</Text>
                  </View>

                  {/* Card Name */}
                  <Text style={styles.cardName} numberOfLines={1}>
                    {card.name}
                  </Text>
                </View>

                {/* Selection Indicator */}
                {isSelected && (
                  <View style={styles.selectionIndicator}>
                    <Text style={styles.selectionCheck}>✓</Text>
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
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    backgroundColor: theme.colors.cardSurface,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  label: {
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
  },
  scrollView: {
    flexGrow: 0,
  },
  contentContainer: {
    gap: theme.spacing.sm,
    paddingRight: theme.spacing.md,
  },
  cardContainer: {
    width: 80,
    height: 100,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.xs,
    justifyContent: 'space-between',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  cardContainerSelected: {
    borderColor: theme.colors.accentCyan,
    shadowColor: theme.colors.accentCyan,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 8,
  },
  cardContent: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  roleIcon: {
    fontSize: 24,
  },
  powerBadge: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    width: 32,
    height: 32,
    borderRadius: theme.borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  powerText: {
    color: theme.colors.textPrimary,
    fontWeight: '700',
    fontSize: 14,
  },
  cardName: {
    color: theme.colors.textPrimary,
    fontSize: 10,
    fontWeight: '600',
    textAlign: 'center',
  },
  selectionIndicator: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: theme.colors.accentCyan,
    width: 24,
    height: 24,
    borderRadius: theme.borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectionCheck: {
    color: '#000',
    fontWeight: '700',
    fontSize: 12,
  },
});
