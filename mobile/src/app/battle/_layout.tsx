/**
 * Battle flow layout with stack navigation
 */

import React from 'react';
import { Stack } from 'expo-router';
import { colors } from '@/constants/theme';

export default function BattleLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor: colors.textPrimary,
        contentStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      <Stack.Screen
        name="setup"
        options={{
          title: 'Battle Setup',
        }}
      />
      <Stack.Screen
        name="match"
        options={{
          title: 'Match',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="result"
        options={{
          title: 'Result',
          headerShown: false,
        }}
      />
    </Stack>
  );
}
