/**
 * Home screen placeholder
 * Full implementation in Component 7
 */

import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, typography, spacing } from '@/constants/theme';
import { useUserStore } from '@/stores/useUserStore';

export default function HomeScreen() {
  const router = useRouter();
  const { trophyCount, leagueTier } = useUserStore();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        padding: spacing.lg,
      }}
    >
      {/* Trophy Display */}
      <View
        style={{
          backgroundColor: colors.cardSurface,
          borderRadius: 12,
          padding: spacing.lg,
          marginBottom: spacing.lg,
        }}
      >
        <Text
          style={[typography.small, { color: colors.textSecondary }]}
        >
          Trophy Count
        </Text>
        <Text
          style={[
            typography.display,
            { color: colors.gold, marginTop: spacing.sm },
          ]}
        >
          {trophyCount}
        </Text>
        <Text
          style={[typography.body, { color: colors.textSecondary }]}
        >
          {leagueTier} League
        </Text>
      </View>

      {/* Quick Battle CTA */}
      <Pressable
        onPress={() => router.push('/battle/setup')}
        style={{
          backgroundColor: colors.primaryBlue,
          padding: spacing.lg,
          borderRadius: 8,
          marginBottom: spacing.lg,
        }}
      >
        <Text
          style={[
            typography.bodyBold,
            { color: colors.background, textAlign: 'center' },
          ]}
        >
          ⚡ Quick Battle
        </Text>
      </Pressable>

      <Text
        style={[typography.small, { color: colors.textSecondary }]}
      >
        More features coming soon...
      </Text>
    </View>
  );
}
