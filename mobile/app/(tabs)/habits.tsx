import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';
import { Colors, Typography, Spacing, BorderRadius } from '../../src/constants/theme';
import { Card, Button, ScreenHeader, ProgressBar, EmptyState } from '../../src/components/ui';
import { getHabits, addHabit, logHabitToday } from '../../src/api';

export default function HabitsScreen() {
  const [habits, setHabits] = useState<any[]>([]);
  const [newHabit, setNewHabit] = useState('');

  useEffect(() => {
    getHabits().then(setHabits);
  }, []);

  const handleAdd = async () => {
    if (!newHabit.trim()) return;
    await addHabit(newHabit);
    const updated = await getHabits();
    setHabits(updated);
    setNewHabit('');
  };

  const handleLog = async (habitId: string) => {
    await logHabitToday(habitId);
    const updated = await getHabits();
    setHabits(updated);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <ScreenHeader title="Habit Tracker" subtitle="Build positive routines, one day at a time." />

      {/* Add Habit */}
      <View style={styles.addRow}>
        <TextInput
          style={styles.input}
          value={newHabit}
          onChangeText={setNewHabit}
          placeholder="Add a new habit..."
          placeholderTextColor={Colors.textDisabled}
          onSubmitEditing={handleAdd}
        />
        <TouchableOpacity
          style={[styles.addBtn, !newHabit.trim() && styles.addBtnDisabled]}
          onPress={handleAdd}
          disabled={!newHabit.trim()}
          activeOpacity={0.8}
        >
          <Text style={styles.addBtnText}>Add</Text>
        </TouchableOpacity>
      </View>

      {/* Habit List */}
      {habits.length > 0 ? (
        <View style={styles.habitList}>
          {habits.map((habit: any) => (
            <Card key={habit.id} style={styles.habitCard}>
              <View style={styles.habitRow}>
                <Text style={styles.habitEmoji}>{habit.emoji}</Text>
                <View style={styles.habitInfo}>
                  <Text style={styles.habitName}>{habit.name}</Text>
                  <Text style={styles.habitStreak}>{habit.streak}-day streak</Text>
                </View>
                <TouchableOpacity
                  style={[styles.logBtn, habit.done && styles.logBtnDone]}
                  onPress={() => handleLog(habit.id)}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.logBtnText, habit.done && styles.logBtnTextDone]}>
                    {habit.done ? 'Done ✓' : 'Log Today'}
                  </Text>
                </TouchableOpacity>
              </View>
              <ProgressBar progress={(habit.streak / 30) * 100} height={6} />
            </Card>
          ))}
        </View>
      ) : (
        <EmptyState
          title="No habits yet"
          subtitle="Add your first habit to start tracking."
          icon="⭐"
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.xl, paddingBottom: Spacing['6xl'] },
  addRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  input: {
    flex: 1,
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
  addBtn: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.xl,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addBtnDisabled: { opacity: 0.5 },
  addBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    fontFamily: Typography.fontFamily,
  },
  habitList: { gap: Spacing.md },
  habitCard: { marginBottom: 0 },
  habitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  habitEmoji: { fontSize: 28 },
  habitInfo: { flex: 1 },
  habitName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textHeading,
    fontFamily: Typography.fontFamily,
  },
  habitStreak: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily,
    marginTop: 2,
  },
  logBtn: {
    backgroundColor: Colors.surfaceSecondary,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  logBtnDone: {
    backgroundColor: Colors.primaryBg,
  },
  logBtnText: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.textBody,
    fontFamily: Typography.fontFamily,
  },
  logBtnTextDone: {
    color: Colors.primaryDark,
  },
});