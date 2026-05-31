/**
 * IPL Top Trumps 2026 Design System
 * Complete theme configuration for Expo React Native
 * From PRD §16
 */

export const colors = {
  // Primary palette
  primaryBlue: '#0057FF',
  gold: '#FFC300',
  accentCyan: '#00D4FF',

  // Background & Surface
  background: '#0B1220', // Deep dark for OLED
  cardSurface: '#1E293B', // Slightly lighter surface
  surfaceHover: '#334155', // For interactive states
  surfaceActive: '#475569', // Active state

  // Status colors
  success: '#00C853',
  successLight: '#4CAF50',
  danger: '#FF3D00',
  dangerLight: '#FF6E40',
  warning: '#FFA600',
  info: '#00B0FF',

  // Text
  textPrimary: '#F8FAFC',
  textSecondary: '#94A3B8',
  textTertiary: '#64748B',
  textDisabled: '#475569',

  // Borders & Dividers
  border: '#334155',
  borderLight: '#475569',
  divider: '#1E293B',

  // Rarity gradients (will use expo-linear-gradient)
  rarityCommon: '#94A3B8',
  rarityCommonDark: '#64748B',
  rarityRare: '#3B82F6',
  rarityRareDark: '#1E40AF',
  rarityEpic: '#A855F7',
  rarityEpicDark: '#7E22CE',
  rarityLegendary: '#FCD34D',
  rarityLegendaryDark: '#F97316',
  rarityIconic: '#EC4899',
  rarityIconicDark: '#BE185D',

  // Overlay & Glass
  overlayDark: 'rgba(11, 18, 32, 0.8)',
  overlayLight: 'rgba(248, 250, 252, 0.1)',
  glass: 'rgba(30, 41, 59, 0.7)',
};

export const typography = {
  // Display (48px, bold)
  display: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 48,
    lineHeight: 56,
    letterSpacing: -0.5,
  },

  // Heading (24px, semibold)
  heading: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: 0,
  },

  // Subheading (20px, semibold)
  subheading: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 20,
    lineHeight: 28,
  },

  // Body (16px, regular)
  body: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    lineHeight: 24,
  },

  // Body Bold (16px, bold)
  bodyBold: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
    lineHeight: 24,
  },

  // Small (14px, regular)
  small: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    lineHeight: 20,
  },

  // Small Bold (14px, bold)
  smallBold: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    lineHeight: 20,
  },

  // Tiny (12px, regular)
  tiny: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    lineHeight: 16,
  },

  // Card Stats (14px, bold, monospace style)
  cardStats: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    lineHeight: 18,
  },

  // Commentary (14px, italic)
  commentary: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    lineHeight: 20,
    fontStyle: 'italic',
  },

  // Trophy Counter (36px, bold)
  trophyCounter: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 36,
    lineHeight: 44,
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
};

export const borderRadius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const shadows = {
  none: 'none',
  sm: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const transitions = {
  fast: 150,
  normal: 300,
  slow: 500,
};

// Complete theme object for convenient import
export const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  transitions,
};

export type Theme = typeof theme;
