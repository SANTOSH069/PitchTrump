/**
 * Register screen placeholder
 */

import React from 'react';
import { View, Text } from 'react-native';
import { colors, typography, spacing } from '@/constants/theme';

export default function RegisterScreen() {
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
        Register
      </Text>
      <Text style={[typography.body, { color: colors.textSecondary }]}>
        Coming in Phase 1.5
      </Text>
    </View>
  );
}
