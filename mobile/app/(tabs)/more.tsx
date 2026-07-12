import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { Colors, Typography, Spacing, BorderRadius } from '../../src/constants/theme';

const menuItems = [
  { icon: '💬', title: 'AI Coach', subtitle: 'Personal coaching & accountability', href: '/coach' as const },
  { icon: '📝', title: 'Journal', subtitle: 'Reflect and grow with AI insights', href: '/journal' as const },
  { icon: '⚙️', title: 'Settings', subtitle: 'Manage your profile & subscription', href: '/settings' as const },
];

export default function MoreScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.pageTitle}>More</Text>
      <Text style={styles.pageSubtitle}>Explore all Vivari features.</Text>

      <View style={styles.menuList}>
        {menuItems.map((item) => (
          <Link key={item.href} href={item.href} asChild>
            <TouchableOpacity style={styles.menuCard} activeOpacity={0.7}>
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <View style={styles.menuInfo}>
                <Text style={styles.menuTitle}>{item.title}</Text>
                <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          </Link>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.xl, paddingBottom: Spacing['6xl'] },
  pageTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.textHeading,
    fontFamily: Typography.fontFamily,
    letterSpacing: -0.5,
  },
  pageSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily,
    marginTop: Spacing.xs,
    marginBottom: Spacing['2xl'],
  },
  menuList: { gap: Spacing.md },
  menuCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  menuIcon: { fontSize: 28 },
  menuInfo: { flex: 1 },
  menuTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textHeading,
    fontFamily: Typography.fontFamily,
  },
  menuSubtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily,
    marginTop: 2,
  },
  chevron: {
    fontSize: 24,
    color: Colors.textDisabled,
    fontFamily: Typography.fontFamily,
  },
});