import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useState, useEffect } from 'react';
import { Colors, Typography, Spacing, BorderRadius } from '../../src/constants/theme';
import { ScreenHeader, EmptyState } from '../../src/components/ui';
import { getWeeklyEvents } from '../../src/api';

const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function CalendarScreen() {
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    getWeeklyEvents().then(setEvents);
  }, []);

  // Calculate dates for the current week
  const getWeekDates = () => {
    const now = new Date();
    const dayOfWeek = now.getDay();
    const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    return weekDays.map((_, i) => {
      const d = new Date(now);
      d.setDate(now.getDate() + mondayOffset + i);
      return d.getDate();
    });
  };

  const weekDates = getWeekDates();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <ScreenHeader title="Calendar" subtitle="Your weekly schedule at a glance." />

      <View style={styles.calendarGrid}>
        {/* Day headers */}
        {weekDays.map((day) => (
          <View key={day} style={styles.dayHeader}>
            <Text style={styles.dayHeaderText}>{day}</Text>
          </View>
        ))}
        {/* Day cells */}
        {weekDays.map((day, i) => {
          const dayEvents = events.filter((e: any) => e.day === day);
          return (
            <View key={i} style={styles.dayCell}>
              <Text style={styles.dayNumber}>{weekDates[i]}</Text>
              {dayEvents.map((event: any, j: number) => (
                <View
                  key={j}
                  style={[
                    styles.eventChip,
                    event.type === 'meeting' ? styles.eventMeeting : styles.eventTask,
                  ]}
                >
                  <Text style={[
                    styles.eventChipText,
                    event.type === 'meeting' ? styles.eventMeetingText : styles.eventTaskText,
                  ]} numberOfLines={1}>
                    {event.time} {event.title}
                  </Text>
                </View>
              ))}
            </View>
          );
        })}
      </View>

      {events.length === 0 && (
        <EmptyState
          title="No events this week"
          subtitle="Add tasks in the planner to see them here."
          icon="📅"
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.xl, paddingBottom: Spacing['6xl'] },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  dayHeader: {
    width: '13.5%',
    backgroundColor: Colors.surfaceSecondary,
    borderRadius: BorderRadius.lg,
    padding: Spacing.sm,
    alignItems: 'center',
  },
  dayHeaderText: {
    fontSize: 11,
    fontWeight: '500',
    color: Colors.textDisabled,
    fontFamily: Typography.fontFamily,
  },
  dayCell: {
    width: '13.5%',
    minHeight: 100,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 4,
  },
  dayNumber: {
    fontSize: 11,
    fontWeight: '500',
    color: Colors.textStrong,
    fontFamily: Typography.fontFamily,
    marginBottom: 4,
  },
  eventChip: {
    borderRadius: 4,
    paddingHorizontal: 4,
    paddingVertical: 2,
    marginBottom: 2,
  },
  eventMeeting: {
    backgroundColor: Colors.primaryBg,
  },
  eventTask: {
    backgroundColor: '#EFF6FF',
  },
  eventChipText: {
    fontSize: 8,
    fontWeight: '500',
    fontFamily: Typography.fontFamily,
  },
  eventMeetingText: {
    color: Colors.primaryDark,
  },
  eventTaskText: {
    color: '#1D4ED8',
  },
});