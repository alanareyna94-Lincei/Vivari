import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';
import { Colors, Typography, Spacing, BorderRadius } from '../src/constants/theme';
import { Card, Button, ScreenHeader, Badge, EmptyState } from '../src/components/ui';
import { getJournalEntries, saveJournalEntry, journalPrompts } from '../src/api';

export default function JournalScreen() {
  const [entries, setEntries] = useState<any[]>([]);
  const [content, setContent] = useState('');
  const [prompt, setPrompt] = useState(journalPrompts[0]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getJournalEntries().then(setEntries);
  }, []);

  const handleSave = async () => {
    if (!content.trim()) return;
    setSaving(true);
    try {
      await saveJournalEntry(content, prompt);
      const updated = await getJournalEntries();
      setEntries(updated);
      setContent('');
    } finally {
      setSaving(false);
    }
  };

  const newPrompt = () => {
    setPrompt(journalPrompts[Math.floor(Math.random() * journalPrompts.length)]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <ScreenHeader title="Journal" subtitle="Reflect, grow, and discover patterns in your thoughts." />

      {/* New Entry */}
      <Card style={styles.section}>
        <View style={styles.promptRow}>
          <Badge label="AI Prompt" variant="accent" />
          <Text style={styles.promptText}>{prompt}</Text>
          <TouchableOpacity onPress={newPrompt}>
            <Text style={styles.newPromptBtn}>New prompt</Text>
          </TouchableOpacity>
        </View>
        <TextInput
          style={styles.textarea}
          value={content}
          onChangeText={setContent}
          placeholder="Start writing..."
          placeholderTextColor={Colors.textDisabled}
          multiline
          numberOfLines={6}
          textAlignVertical="top"
        />
        <TouchableOpacity
          style={[styles.saveBtn, (!content.trim() || saving) && styles.saveBtnDisabled]}
          onPress={handleSave}
          disabled={!content.trim() || saving}
          activeOpacity={0.8}
        >
          <Text style={styles.saveBtnText}>{saving ? 'Saving...' : 'Save Entry'}</Text>
        </TouchableOpacity>
      </Card>

      {/* Recent Entries */}
      <Text style={styles.recentTitle}>Recent Entries</Text>
      {entries.length > 0 ? (
        <View style={styles.entriesList}>
          {entries.map((entry: any) => (
            <TouchableOpacity key={entry.id} style={styles.entryCard} activeOpacity={0.7}>
              <View style={styles.entryHeader}>
                <Text style={styles.entryDate}>{entry.date}</Text>
                <Text style={styles.entryMood}>
                  {entry.mood === 'happy' ? '😊' : entry.mood === 'sad' ? '😢' : '😐'}
                </Text>
              </View>
              <Text style={styles.entryPreview} numberOfLines={2}>
                {entry.preview}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <EmptyState
          title="No entries yet"
          subtitle="Start journaling with the help of AI prompts."
          icon="📝"
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.xl, paddingBottom: Spacing['6xl'] },
  section: { marginBottom: Spacing.xl },
  promptRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
    flexWrap: 'wrap',
  },
  promptText: {
    flex: 1,
    fontSize: 14,
    fontStyle: 'italic',
    color: Colors.textBody,
    fontFamily: Typography.fontFamily,
    lineHeight: 20,
  },
  newPromptBtn: {
    fontSize: 12,
    color: Colors.primary,
    fontFamily: Typography.fontFamily,
    fontWeight: '500',
  },
  textarea: {
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    fontSize: 14,
    color: Colors.textStrong,
    fontFamily: Typography.fontFamily,
    minHeight: 140,
    lineHeight: 22,
  },
  saveBtn: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.lg,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    alignSelf: 'flex-start',
    marginTop: Spacing.md,
  },
  saveBtnDisabled: { opacity: 0.5 },
  saveBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    fontFamily: Typography.fontFamily,
  },
  recentTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textHeading,
    fontFamily: Typography.fontFamily,
    marginBottom: Spacing.md,
  },
  entriesList: { gap: Spacing.md },
  entryCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.lg,
  },
  entryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  entryDate: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textStrong,
    fontFamily: Typography.fontFamily,
  },
  entryMood: { fontSize: 16 },
  entryPreview: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily,
    lineHeight: 19,
  },
});