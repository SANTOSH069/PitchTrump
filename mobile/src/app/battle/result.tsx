/**
 * Match result screen placeholder
 */

import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, typography, spacing } from '@/constants/theme';

export default function ResultScreen() {
  const router = useRouter();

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
      <Text style={[typography.display, { color: colors.gold }]}>
        🎉
      </Text>
      <Text
        style={[
          typography.heading,
          { color: colors.success, marginTop: spacing.lg },
        ]}
      >
        You Won!
      </Text>
      <Text
        style={[
          typography.body,
          { color: colors.textSecondary, marginTop: spacing.md },
        ]}
      >
        +30 Trophies
      </Text>

      <Pressable
        onPress={() => router.replace('/(main)/home')}
        style={{
          backgroundColor: colors.primaryBlue,
          padding: spacing.lg,
          borderRadius: 8,
          marginTop: spacing.xl,
          width: '100%',
        }}
      >
        <Text
          style={[
            typography.bodyBold,
            { color: colors.background, textAlign: 'center' },
          ]}
        >
          Back to Home
        </Text>
      </Pressable>

      <Pressable
        onPress={() => router.replace('/battle/setup')}
        style={{
          backgroundColor: colors.cardSurface,
          padding: spacing.lg,
          borderRadius: 8,
          marginTop: spacing.md,
          width: '100%',
          borderWidth: 1,
          borderColor: colors.border,
        }}
      >
        <Text
          style={[
            typography.bodyBold,
            { color: colors.primaryBlue, textAlign: 'center' },
          ]}
        >
          Play Again
        </Text>
      </Pressable>
    </View>
  );
}
