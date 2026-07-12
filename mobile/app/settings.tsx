import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Linking } from 'react-native';
import { Colors, Typography, Spacing, BorderRadius } from '../src/constants/theme';
import { Card, ScreenHeader } from '../src/components/ui';

const PRO_MONTHLY_URL = 'https://buy.stripe.com/6oU8wPdYc5LKfLH6sm2Ry00';
const PRO_ANNUAL_URL = 'https://buy.stripe.com/5kQ14n7zOca8arneYS2Ry01';

export default function SettingsScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <ScreenHeader title="Settings" subtitle="Customize your Vivari experience." />

      {/* Profile */}
      <Card style={styles.section}>
        <Text style={styles.sectionTitle}>Profile</Text>
        <View style={styles.fieldGroup}>
          <View>
            <Text style={styles.label}>Name</Text>
            <TextInput
              style={styles.input}
              defaultValue="Alex"
              placeholderTextColor={Colors.textDisabled}
            />
          </View>
          <View>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              defaultValue="alex@example.com"
              keyboardType="email-address"
              placeholderTextColor={Colors.textDisabled}
            />
          </View>
        </View>
      </Card>

      {/* Subscription */}
      <Card style={styles.section}>
        <Text style={styles.sectionTitle}>Subscription</Text>
        <Text style={styles.sectionSubtitle}>Choose the plan that works for you.</Text>

        <View style={styles.plansGrid}>
          {/* Free Plan */}
          <View style={[styles.planCard, styles.freePlan]}>
            <Text style={styles.planName}>Free</Text>
            <Text style={styles.planPrice}>$0</Text>
            <Text style={styles.planPeriod}>forever free</Text>
            <View style={styles.featureList}>
              <FeatureItem text="Basic planning" included />
              <FeatureItem text="3 active habits" included />
              <FeatureItem text="2 goals" included />
              <FeatureItem text="Journaling" included />
              <FeatureItem text="AI Coach (limited)" included={false} />
            </View>
            <View style={styles.currentPlanBadge}>
              <Text style={styles.currentPlanText}>Current Plan</Text>
            </View>
          </View>

          {/* Pro Plan */}
          <View style={[styles.planCard, styles.proPlan]}>
            <View style={styles.popularBadge}>
              <Text style={styles.popularText}>Popular</Text>
            </View>
            <Text style={styles.planName}>Pro</Text>
            <Text style={styles.planPrice}>$12.99</Text>
            <Text style={styles.planPeriod}>per month</Text>
            <View style={styles.featureList}>
              <FeatureItem text="Unlimited planning" included />
              <FeatureItem text="Unlimited habits" included />
              <FeatureItem text="Unlimited goals" included />
              <FeatureItem text="Unlimited AI Coaching" included />
              <FeatureItem text="Advanced analytics" included />
            </View>
            <TouchableOpacity
              style={styles.subscribeBtn}
              onPress={() => Linking.openURL(PRO_MONTHLY_URL)}
              activeOpacity={0.8}
            >
              <Text style={styles.subscribeBtnText}>Subscribe $12.99/mo</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.annualBtn}
              onPress={() => Linking.openURL(PRO_ANNUAL_URL)}
              activeOpacity={0.8}
            >
              <Text style={styles.annualBtnText}>Save 36% — $99.99/yr</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Card>

      {/* Preferences */}
      <Card style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        {[
          { label: 'Daily morning plan', desc: 'Receive an AI-generated daily plan each morning' },
          { label: 'Habit reminders', desc: 'Get gentle nudges for your habits throughout the day' },
          { label: 'Weekly goal review', desc: 'Weekly summary of your goal progress' },
          { label: 'Journal prompts', desc: 'Daily AI journaling prompts based on your mood' },
        ].map((pref) => (
          <View key={pref.label} style={styles.prefRow}>
            <View style={styles.prefInfo}>
              <Text style={styles.prefLabel}>{pref.label}</Text>
              <Text style={styles.prefDesc}>{pref.desc}</Text>
            </View>
            <View style={[styles.toggle, styles.toggleActive]} />
          </View>
        ))}
      </Card>

      {/* Save Button */}
      <TouchableOpacity style={styles.saveBtn} activeOpacity={0.8}>
        <Text style={styles.saveBtnText}>Save Settings</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function FeatureItem({ text, included }: { text: string; included: boolean }) {
  return (
    <View style={styles.featureRow}>
      <Text style={[styles.featureCheck, included ? styles.featureIncluded : styles.featureExcluded]}>
        {included ? '✓' : '✗'}
      </Text>
      <Text style={[styles.featureText, !included && styles.featureTextDisabled]}>
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.xl, paddingBottom: Spacing['6xl'] },
  section: { marginBottom: Spacing.xl },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textHeading,
    fontFamily: Typography.fontFamily,
    marginBottom: Spacing.xs,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily,
    marginBottom: Spacing.lg,
  },
  fieldGroup: { gap: Spacing.lg },
  label: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.textBody,
    fontFamily: Typography.fontFamily,
    marginBottom: Spacing.sm,
  },
  input: {
    backgroundColor: Colors.background,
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
  plansGrid: {
    gap: Spacing.lg,
  },
  planCard: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.xl,
    position: 'relative',
  },
  freePlan: {
    backgroundColor: Colors.surfaceSecondary,
  },
  proPlan: {
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  popularBadge: {
    position: 'absolute',
    top: -12,
    left: Spacing.lg,
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: 2,
  },
  popularText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FFFFFF',
    fontFamily: Typography.fontFamily,
  },
  planName: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.textHeading,
    fontFamily: Typography.fontFamily,
  },
  planPrice: {
    fontSize: 32,
    fontWeight: '700',
    color: Colors.textHeading,
    fontFamily: Typography.fontFamily,
    marginTop: Spacing.sm,
  },
  planPeriod: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily,
  },
  featureList: {
    marginTop: Spacing.lg,
    gap: Spacing.sm,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  featureCheck: {
    fontSize: 14,
    fontWeight: '600',
    width: 16,
  },
  featureIncluded: { color: Colors.primary },
  featureExcluded: { color: Colors.borderLight },
  featureText: {
    fontSize: 13,
    color: Colors.textBody,
    fontFamily: Typography.fontFamily,
  },
  featureTextDisabled: {
    color: Colors.textDisabled,
  },
  currentPlanBadge: {
    marginTop: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  currentPlanText: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.textBody,
    fontFamily: Typography.fontFamily,
  },
  subscribeBtn: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.lg,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    marginTop: Spacing.lg,
  },
  subscribeBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    fontFamily: Typography.fontFamily,
  },
  annualBtn: {
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.primaryBorder,
    backgroundColor: Colors.primaryBg,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  annualBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primaryDark,
    fontFamily: Typography.fontFamily,
  },
  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  prefInfo: { flex: 1, marginRight: Spacing.lg },
  prefLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textStrong,
    fontFamily: Typography.fontFamily,
  },
  prefDesc: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily,
    marginTop: 2,
  },
  toggle: {
    width: 44,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.borderLight,
  },
  toggleActive: {
    backgroundColor: Colors.primary,
  },
  saveBtn: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.xl,
    paddingVertical: Spacing.lg,
    alignItems: 'center',
    marginTop: Spacing.lg,
  },
  saveBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    fontFamily: Typography.fontFamily,
  },
});