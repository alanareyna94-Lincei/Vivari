import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';
import { Colors, Typography, Spacing, BorderRadius } from '../../src/constants/theme';
import { Card, Button, ScreenHeader, ProgressBar, EmptyState } from '../../src/components/ui';
import { getGoals, toggleStep } from '../../src/api';

export default function GoalsScreen() {
  const [goals, setGoals] = useState<any[]>([]);

  useEffect(() => {
    getGoals().then(setGoals);
  }, []);

  const handleToggle = async (goalId: string, stepIdx: number) => {
    const goal = goals.find((g: any) => g.id === goalId);
    if (!goal) return;
    await toggleStep(goalId, stepIdx, goal.steps);
    const updated = await getGoals();
    setGoals(updated);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <ScreenHeader title="Goals" subtitle="Set ambitious goals. Vivari breaks them into steps." />

      {goals.length > 0 ? (
        <View style={styles.goalList}>
          {goals.map((goal: any) => (
            <Card key={goal.id} style={styles.goalCard}>
              {/* Goal Header */}
              <View style={styles.goalHeader}>
                <View style={styles.goalInfo}>
                  <Text style={styles.goalTitle}>{goal.title}</Text>
                  {goal.description && (
                    <Text style={styles.goalDesc}>{goal.description}</Text>
                  )}
                  {goal.deadline && (
                    <Text style={styles.goalDeadline}>Deadline: {goal.deadline}</Text>
                  )}
                </View>
                <View style={styles.goalProgress}>
                  <Text style={styles.goalPercent}>{goal.progress}%</Text>
                  <View style={styles.progressRing}>
                    <View style={[styles.progressRingFill, { width: `${goal.progress}%` as any }]} />
                  </View>
                </View>
              </View>

              {/* Steps */}
              <View style={styles.stepsList}>
                {(goal.steps || []).map((step: any, idx: number) => (
                  <TouchableOpacity
                    key={idx}
                    style={styles.stepRow}
                    onPress={() => handleToggle(goal.id, idx)}
                    activeOpacity={0.7}
                  >
                    <View style={[styles.checkbox, step.done && styles.checkboxDone]}>
                      {step.done && <Text style={styles.checkmark}>✓</Text>}
                    </View>
                    <Text style={[styles.stepText, step.done && styles.stepDone]}>
                      {step.text}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </Card>
          ))}
        </View>
      ) : (
        <EmptyState
          title="No goals yet"
          subtitle="Create a goal and Vivari will help you break it down."
          icon="🎯"
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.xl, paddingBottom: Spacing['6xl'] },
  goalList: { gap: Spacing.lg },
  goalCard: { marginBottom: 0 },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  goalInfo: { flex: 1, marginRight: Spacing.lg },
  goalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textHeading,
    fontFamily: Typography.fontFamily,
  },
  goalDesc: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily,
    marginTop: 4,
  },
  goalDeadline: {
    fontSize: 12,
    color: Colors.textDisabled,
    fontFamily: Typography.fontFamily,
    marginTop: 4,
  },
  goalProgress: {
    alignItems: 'center',
  },
  goalPercent: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.primary,
    fontFamily: Typography.fontFamily,
  },
  progressRing: {
    width: 48,
    height: 6,
    backgroundColor: Colors.border,
    borderRadius: 3,
    overflow: 'hidden',
    marginTop: 4,
  },
  progressRingFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 3,
  },
  stepsList: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: Spacing.md,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxDone: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  checkmark: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  stepText: {
    flex: 1,
    fontSize: 14,
    color: Colors.textStrong,
    fontFamily: Typography.fontFamily,
  },
  stepDone: {
    textDecorationLine: 'line-through',
    color: Colors.textDisabled,
  },
});