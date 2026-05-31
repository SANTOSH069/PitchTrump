/**
 * Match simulation screen placeholder
 */

import React from 'react';
import { View, Text } from 'react-native';
import { colors, typography, spacing } from '@/constants/theme';

export default function MatchScreen() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        justifyContent: 'center',
        alignItems: 'center',
        padding: spacing.lg,
      }}
    >
      <Text style={[typography.heading, { color: colors.textPrimary }]}>
        🏏 Match Simulation
      </Text>
      <Text
        style={[
          typography.body,
          { color: colors.textSecondary, marginTop: spacing.lg },
        ]}
      >
        Calculating results...
      </Text>
    </View>
  );
}
