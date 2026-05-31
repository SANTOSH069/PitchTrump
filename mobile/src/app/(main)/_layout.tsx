/**
 * Main app layout with bottom tabs
 */

import React from 'react';
import { View, Text } from 'react-native';
import { Tabs } from 'expo-router';
import { colors, typography } from '@/constants/theme';

const TabIcon = ({ name }: { name: string }) => (
  <Text style={{ fontSize: 24 }}>{name}</Text>
);

export default function MainLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: colors.cardSurface,
          borderTopColor: colors.border,
          borderTopWidth: 1,
        },
        tabBarLabelStyle: typography.tiny,
        tabBarActiveTintColor: colors.primaryBlue,
        tabBarInactiveTintColor: colors.textSecondary,
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor: colors.textPrimary,
        contentStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: () => <TabIcon name="🏠" />,
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="collection"
        options={{
          title: 'Cards',
          tabBarIcon: () => <TabIcon name="🃏" />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: () => <TabIcon name="👤" />,
        }}
      />
    </Tabs>
  );
}
