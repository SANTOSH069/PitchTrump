/**
 * Battle setup screen placeholder
 */

import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, typography, spacing } from '@/constants/theme';

export default function BattleSetupScreen() {
  const router = useRouter();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        padding: spacing.lg,
      }}
    >
      <Text style={[typography.heading, { color: colors.textPrimary }]}>
        Battle Setup
      </Text>

      <View
        style={{
          backgroundColor: colors.cardSurface,
          padding: spacing.lg,
          borderRadius: 8,
          marginTop: spacing.lg,
        }}
      >
        <Text
          style={[
            typography.small,
            { color: colors.textSecondary },
          ]}
        >
          Pitch: FLAT
        </Text>
        <Text
          style={[
            typography.small,
            { color: colors.textSecondary, marginTop: spacing.sm },
          ]}
        >
          Weather: SUNNY
        </Text>
        <Text
          style={[
            typography.small,
            { color: colors.textSecondary, marginTop: spacing.sm },
          ]}
        >
          Stadium: Vizag
        </Text>
      </View>

      <Pressable
        onPress={() => router.push('/battle/match')}
        style={{
          backgroundColor: colors.primaryBlue,
          padding: spacing.lg,
          borderRadius: 8,
          marginTop: spacing.xl,
        }}
      >
        <Text
          style={[
            typography.bodyBold,
            { color: colors.background, textAlign: 'center' },
          ]}
        >
          Start Battle
        </Text>
      </Pressable>
    </View>
  );
}
