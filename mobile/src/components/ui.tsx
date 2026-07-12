import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  TextInput,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Colors, Typography, BorderRadius, Spacing } from '../constants/theme';

// ─── Button ─────────────────────────────────────

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'accent';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
}

export function Button({ title, onPress, variant = 'primary', disabled, loading, style }: ButtonProps) {
  const bgColor = {
    primary: Colors.primary,
    secondary: Colors.surfaceSecondary,
    ghost: 'transparent',
    accent: Colors.accent,
  }[variant];

  const textColor = {
    primary: '#FFFFFF',
    secondary: Colors.textStrong,
    ghost: Colors.textBody,
    accent: '#FFFFFF',
  }[variant];

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.button,
        { backgroundColor: disabled ? Colors.borderLight : bgColor },
        style,
      ]}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator size="small" color={textColor} />
      ) : (
        <Text style={[styles.buttonText, { color: disabled ? Colors.textDisabled : textColor }]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}

// ─── Card ─────────────────────────────────────

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  elevated?: boolean;
}

export function Card({ children, style, elevated }: CardProps) {
  return (
    <View
      style={[
        styles.card,
        elevated && styles.cardElevated,
        style,
      ]}
    >
      {children}
    </View>
  );
}

// ─── Input ─────────────────────────────────────

interface InputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  multiline?: boolean;
  rows?: number;
  secureTextEntry?: boolean;
  style?: ViewStyle;
  inputStyle?: TextStyle;
  onSubmitEditing?: () => void;
}

export function Input({
  value, onChangeText, placeholder, multiline, rows,
  secureTextEntry, style, inputStyle, onSubmitEditing,
}: InputProps) {
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={Colors.textDisabled}
      multiline={multiline}
      numberOfLines={rows}
      secureTextEntry={secureTextEntry}
      onSubmitEditing={onSubmitEditing}
      style={[
        styles.input,
        multiline && { minHeight: rows ? rows * 24 : 100, textAlignVertical: 'top' },
        inputStyle,
      ]}
    />
  );
}

// ─── Badge ─────────────────────────────────────

interface BadgeProps {
  label: string;
  variant?: 'default' | 'primary' | 'accent';
}

export function Badge({ label, variant = 'default' }: BadgeProps) {
  const bgColor = {
    default: Colors.surfaceSecondary,
    primary: Colors.primaryBg,
    accent: Colors.accentBg,
  }[variant];
  const textColor = {
    default: Colors.textBody,
    primary: Colors.primaryDark,
    accent: Colors.accentDark,
  }[variant];

  return (
    <View style={[styles.badge, { backgroundColor: bgColor }]}>
      <Text style={[styles.badgeText, { color: textColor }]}>{label}</Text>
    </View>
  );
}

// ─── Progress Bar ─────────────────────────────────────

interface ProgressBarProps {
  progress: number; // 0-100
  height?: number;
  color?: string;
}

export function ProgressBar({ progress, height = 8, color = Colors.primary }: ProgressBarProps) {
  return (
    <View style={[styles.progressBg, { height }]}>
      <View style={[styles.progressFill, { width: `${Math.min(progress, 100)}%` as any, backgroundColor: color }]} />
    </View>
  );
}

// ─── Empty State ─────────────────────────────────────

interface EmptyStateProps {
  title: string;
  subtitle?: string;
  icon?: string;
}

export function EmptyState({ title, subtitle, icon }: EmptyStateProps) {
  return (
    <View style={styles.emptyState}>
      <Text style={styles.emptyIcon}>{icon || '📋'}</Text>
      <Text style={styles.emptyTitle}>{title}</Text>
      {subtitle && <Text style={styles.emptySubtitle}>{subtitle}</Text>}
    </View>
  );
}

// ─── Screen Header ─────────────────────────────────────

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
}

export function ScreenHeader({ title, subtitle }: ScreenHeaderProps) {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>{title}</Text>
      {subtitle && <Text style={styles.headerSubtitle}>{subtitle}</Text>}
    </View>
  );
}

// ─── Styles ─────────────────────────────────────

const styles = StyleSheet.create({
  button: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: Typography.fontFamily,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.xl,
  },
  cardElevated: {
    borderWidth: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 4,
  },
  input: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    fontSize: 14,
    color: Colors.textStrong,
    fontFamily: Typography.fontFamily,
    minHeight: 44,
  },
  badge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '500',
    fontFamily: Typography.fontFamily,
  },
  progressBg: {
    backgroundColor: Colors.border,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: BorderRadius.full,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing['6xl'],
    paddingHorizontal: Spacing.xl,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: Spacing.lg,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textHeading,
    fontFamily: Typography.fontFamily,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },
  header: {
    marginBottom: Spacing['2xl'],
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.textHeading,
    fontFamily: Typography.fontFamily,
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily,
    marginTop: Spacing.xs,
  },
});