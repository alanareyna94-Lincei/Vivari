import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';
import { Colors, Typography, Spacing, BorderRadius } from '../../src/constants/theme';
import { Card, Badge, ScreenHeader, EmptyState } from '../../src/components/ui';
import { getTodaysTasks, generatePlan } from '../../src/api';

export default function PlannerScreen() {
  const [input, setInput] = useState('');
  const [plan, setPlan] = useState<{ time: string; title: string }[] | null>(null);
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // Load tasks on mount
  useEffect(() => {
    getTodaysTasks().then(setTasks);
  }, []);

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const result = await generatePlan(input);
      setPlan(result);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <ScreenHeader title="AI Planner" subtitle="Describe your day, and Vivari will build a plan for you." />

      {/* Today's Tasks */}
      {tasks.length > 0 && (
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Schedule</Text>
          {tasks.map((task: any) => (
            <View key={task.id} style={styles.taskRow}>
              <Text style={styles.taskTime}>
                {task.scheduled_date
                  ? new Date(task.scheduled_date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                  : ''}
              </Text>
              <Text style={[styles.taskTitle, task.status === 'completed' && styles.taskDone]}>
                {task.title}
              </Text>
              {task.status === 'completed' && (
                <Badge label="Done" variant="primary" />
              )}
            </View>
          ))}
        </Card>
      )}

      {/* Input */}
      <Card style={styles.section}>
        <Text style={styles.inputLabel}>What do you need to accomplish?</Text>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder='e.g. "Plan my week — project deadline Friday"'
            placeholderTextColor={Colors.textDisabled}
          />
          <TouchableOpacity
            style={[styles.generateBtn, !input.trim() && styles.generateBtnDisabled]}
            onPress={handleGenerate}
            disabled={!input.trim() || loading}
            activeOpacity={0.8}
          >
            <Text style={styles.generateBtnText}>{loading ? '...' : 'Generate'}</Text>
          </TouchableOpacity>
        </View>
      </Card>

      {/* AI Generated Plan */}
      {plan && (
        <Card style={styles.section}>
          <View style={styles.planHeader}>
            <Text style={styles.sectionTitle}>Suggested Schedule</Text>
            <Badge label="AI Generated" variant="primary" />
          </View>
          {plan.map((item, i) => (
            <View key={i} style={styles.planRow}>
              <Text style={styles.planTime}>{item.time}</Text>
              <Text style={styles.planTask}>{item.title}</Text>
            </View>
          ))}
        </Card>
      )}

      {!plan && tasks.length === 0 && (
        <EmptyState
          title="Plan your day"
          subtitle="Describe your priorities above and let Vivari create a tailored schedule."
          icon="📝"
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.xl, paddingBottom: Spacing['6xl'] },
  section: { marginBottom: Spacing.lg },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Spacing.md,
    fontFamily: Typography.fontFamily,
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  taskTime: {
    fontSize: 12,
    fontFamily: 'monospace',
    color: Colors.textDisabled,
    width: 50,
  },
  taskTitle: {
    flex: 1,
    fontSize: 14,
    color: Colors.textStrong,
    fontFamily: Typography.fontFamily,
  },
  taskDone: {
    textDecorationLine: 'line-through',
    color: Colors.textDisabled,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textBody,
    marginBottom: Spacing.md,
    fontFamily: Typography.fontFamily,
  },
  inputRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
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
  generateBtn: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.xl,
    justifyContent: 'center',
    alignItems: 'center',
  },
  generateBtnDisabled: {
    opacity: 0.5,
  },
  generateBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    fontFamily: Typography.fontFamily,
  },
  planHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  planRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  planTime: {
    width: 56,
    fontSize: 12,
    fontFamily: 'monospace',
    fontWeight: '500',
    color: Colors.textDisabled,
  },
  planTask: {
    flex: 1,
    fontSize: 14,
    color: Colors.textStrong,
    fontFamily: Typography.fontFamily,
  },
});