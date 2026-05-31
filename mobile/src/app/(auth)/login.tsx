/**
 * Placeholder login screen
 * Full implementation in Component 7
 */

import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, typography, spacing } from '@/constants/theme';
import { useAuthStore } from '@/stores/useAuthStore';

export default function LoginScreen() {
  const router = useRouter();
  const createGuestSession = useAuthStore((s) => s.createGuestSession);

  const handleGuestLogin = async () => {
    await createGuestSession('Guest Player');
    router.replace('/(main)/home');
  };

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
      <Text style={[typography.display, { color: colors.gold }]}>🏏</Text>
      <Text
        style={[
          typography.heading,
          { color: colors.textPrimary, marginTop: spacing.lg },
        ]}
      >
        IPL Top Trumps
      </Text>
      <Text
        style={[
          typography.body,
          { color: colors.textSecondary, marginTop: spacing.md },
        ]}
      >
        Play, win, rise through the leagues!
      </Text>

      <Pressable
        onPress={handleGuestLogin}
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
          Play as Guest
        </Text>
      </Pressable>

      <Text
        style={[
          typography.small,
          { color: colors.textSecondary, marginTop: spacing.xl },
        ]}
      >
        Email login coming soon
      </Text>
    </View>
  );
}
