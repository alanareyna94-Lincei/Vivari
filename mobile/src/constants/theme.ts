// Vivari Design System Constants
export const Colors = {
  // Primary - Emerald/Teal
  primary: '#059669',
  primaryLight: '#10B981',
  primaryDark: '#047857',
  primaryBg: '#ECFDF5',
  primaryBgDark: '#064E3B',
  primaryBorder: '#A7F3D0',

  // Accent - Amber
  accent: '#F59E0B',
  accentLight: '#FBBF24',
  accentDark: '#D97706',
  accentBg: '#FFFBEB',

  // Semantic
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',

  // Neutrals - Warm Slate
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceSecondary: '#F1F5F9',
  border: '#E2E8F0',
  borderLight: '#CBD5E1',
  textDisabled: '#94A3B8',
  textSecondary: '#64748B',
  textBody: '#475569',
  textStrong: '#334155',
  textHeading: '#1E293B',
  textDark: '#0F172A',

  // Dark mode
  darkBackground: '#0F172A',
  darkSurface: '#1E293B',
  darkSurfaceSecondary: '#334155',
  darkBorder: '#1E293B',
  darkText: '#F1F5F9',
  darkTextSecondary: '#94A3B8',
};

export const Typography = {
  fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  displayXl: { fontSize: 60, lineHeight: 66, fontWeight: '700' as const },
  displayLg: { fontSize: 48, lineHeight: 55, fontWeight: '700' as const },
  headingXl: { fontSize: 36, lineHeight: 43, fontWeight: '600' as const },
  headingLg: { fontSize: 30, lineHeight: 38, fontWeight: '600' as const },
  headingMd: { fontSize: 24, lineHeight: 31, fontWeight: '600' as const },
  headingSm: { fontSize: 20, lineHeight: 27, fontWeight: '600' as const },
  bodyLg: { fontSize: 18, lineHeight: 29, fontWeight: '400' as const },
  body: { fontSize: 16, lineHeight: 24, fontWeight: '400' as const },
  bodySm: { fontSize: 14, lineHeight: 21, fontWeight: '400' as const },
  caption: { fontSize: 12, lineHeight: 18, fontWeight: '400' as const },
  tiny: { fontSize: 10, lineHeight: 14, fontWeight: '500' as const },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
  '6xl': 64,
  '8xl': 80,
  '10xl': 96,
};

export const BorderRadius = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  full: 9999,
};