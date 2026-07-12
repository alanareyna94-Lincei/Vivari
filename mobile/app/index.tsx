import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Link } from 'expo-router';
import { Colors, Typography, Spacing, BorderRadius } from '../src/constants/theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function LandingScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView style={[styles.container, { paddingTop: insets.top + 40 }]}>
      {/* Logo & Brand */}
      <View style={styles.hero}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>V</Text>
        </View>
        <Text style={styles.brandName}>Vivari</Text>
        <Text style={styles.tagline}>Your life, intelligently planned</Text>
      </View>

      {/* Feature Cards */}
      <View style={styles.features}>
        <FeatureCard icon="🎯" title="AI Planning" description="Describe your day, get a tailored schedule" />
        <FeatureCard icon="📊" title="Habit Tracking" description="Build routines that stick" />
        <FeatureCard icon="🎯" title="Goal Management" description="Break big goals into achievable steps" />
        <FeatureCard icon="💬" title="AI Coach" description="Personal coaching & accountability" />
        <FeatureCard icon="📝" title="Journaling" description="Reflect and grow with AI insights" />
      </View>

      {/* CTA */}
      <View style={styles.ctaSection}>
        <Link href="/(tabs)/planner" asChild>
          <TouchableOpacity style={styles.ctaButton} activeOpacity={0.8}>
            <Text style={styles.ctaText}>Get Started</Text>
          </TouchableOpacity>
        </Link>
        <Text style={styles.footerText}>
          Organize your life with the power of AI
        </Text>
      </View>
    </ScrollView>
  );
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <View style={styles.featureCard}>
      <Text style={styles.featureIcon}>{icon}</Text>
      <View style={styles.featureContent}>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureDesc}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  hero: {
    alignItems: 'center',
    paddingVertical: Spacing['6xl'],
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius['2xl'],
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  logoText: {
    fontSize: 40,
    fontWeight: '700',
    color: '#FFFFFF',
    fontFamily: Typography.fontFamily,
  },
  brandName: {
    fontSize: 36,
    fontWeight: '700',
    color: Colors.textHeading,
    fontFamily: Typography.fontFamily,
    letterSpacing: -1,
  },
  tagline: {
    fontSize: 16,
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily,
    marginTop: Spacing.sm,
  },
  features: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.md,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  featureIcon: {
    fontSize: 32,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textHeading,
    fontFamily: Typography.fontFamily,
  },
  featureDesc: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily,
    marginTop: 2,
  },
  ctaSection: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing['5xl'],
    alignItems: 'center',
  },
  ctaButton: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.lg,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing['6xl'],
    width: '100%',
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  ctaText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    fontFamily: Typography.fontFamily,
  },
  footerText: {
    marginTop: Spacing.lg,
    fontSize: 13,
    color: Colors.textDisabled,
    fontFamily: Typography.fontFamily,
  },
});