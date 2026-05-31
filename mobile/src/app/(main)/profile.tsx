/**
 * Profile screen placeholder
 */

import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { colors, typography, spacing } from '@/constants/theme';
import { useUserStore } from '@/stores/useUserStore';
import { useAuthStore } from '@/stores/useAuthStore';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
  const router = useRouter();
  const { username, trophyCount } = useUserStore();
  const logout = useAuthStore((s) => s.logout);

  const handleLogout = async () => {
    await logout();
    router.replace('/(auth)/login');
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        padding: spacing.lg,
      }}
    >
      <Text style={[typography.heading, { color: colors.textPrimary }]}>
        {username}
      </Text>
      <Text
        style={[
          typography.body,
          { color: colors.textSecondary, marginTop: spacing.md },
        ]}
      >
        Trophies: {trophyCount}
      </Text>

      <Pressable
        onPress={handleLogout}
        style={{
          backgroundColor: colors.danger,
          padding: spacing.lg,
          borderRadius: 8,
          marginTop: spacing.xl,
        }}
      >
        <Text
          style={[
            typography.bodyBold,
            { color: colors.textPrimary, textAlign: 'center' },
          ]}
        >
          Logout
        </Text>
      </Pressable>
    </View>
  );
}
