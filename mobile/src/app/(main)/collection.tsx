/**
 * Collection (cards) screen placeholder
 */

import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { colors, typography, spacing } from '@/constants/theme';
import { useCardStore } from '@/stores/useCardStore';

export default function CollectionScreen() {
  const { cards } = useCardStore();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        padding: spacing.lg,
      }}
    >
      <Text style={[typography.heading, { color: colors.textPrimary }]}>
        My Cards
      </Text>
      <Text
        style={[
          typography.body,
          { color: colors.textSecondary, marginTop: spacing.md },
        ]}
      >
        You have {cards.size} cards
      </Text>
      <Text
        style={[
          typography.small,
          { color: colors.textSecondary, marginTop: spacing.lg },
        ]}
      >
        Card grid view coming in Phase 1...
      </Text>
    </View>
  );
}
