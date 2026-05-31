/**
 * Splash screen (index.tsx)
 * Auto-navigates to auth or home based on session
 */

import React, { useEffect } from 'react';
import { View, Animated, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { Text } from 'react-native';
import { colors, typography } from '@/constants/theme';
import { useAuthStore } from '@/stores/useAuthStore';

export default function SplashScreen() {
  const router = useRouter();
  const { isInitialized, isAuthenticated } = useAuthStore();

  useEffect(() => {
    // Simulate startup delay (in production, check Secure Store)
    const timer = setTimeout(() => {
      if (isInitialized) {
        if (isAuthenticated) {
          router.replace('/(main)/home');
        } else {
          router.replace('/(auth)/login');
        }
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [isInitialized, isAuthenticated]);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {/* Logo placeholder */}
      <Text
        style={[
          typography.display,
          { color: colors.gold, marginBottom: 20 },
        ]}
      >
        🏏
      </Text>
      <Text
        style={[typography.heading, { color: colors.textPrimary }]}
      >
        IPL Top Trumps
      </Text>
      <Text
        style={[
          typography.small,
          { color: colors.textSecondary, marginTop: 8 },
        ]}
      >
        2026
      </Text>
      <ActivityIndicator
        size="small"
        color={colors.primaryBlue}
        style={{ marginTop: 40 }}
      />
    </View>
  );
}
