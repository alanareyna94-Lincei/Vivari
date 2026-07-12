import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useState, useEffect } from 'react';
import { Colors, Typography, Spacing, BorderRadius } from '../src/constants/theme';
import { getCoachingMessages, sendCoachingMessage } from '../src/api';

const suggestions = [
  "I'm feeling unmotivated today. Any tips?",
  "How can I improve my morning routine?",
  "Help me break down my goal into steps",
  "I'm struggling with work-life balance",
];

export default function CoachScreen() {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getCoachingMessages().then(setMessages);
  }, []);

  const sendMsg = async (text: string) => {
    if (!text.trim() || loading) return;
    setInput('');
    setMessages((prev: any) => [...prev, { role: 'user', text }]);
    setLoading(true);
    try {
      const result = await sendCoachingMessage(text);
      setMessages((prev: any) => [...prev, { role: 'assistant', text: result.response }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      {/* Coach Header */}
      <View style={styles.coachHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>V</Text>
        </View>
        <View>
          <Text style={styles.coachName}>Vivari Coach</Text>
          <Text style={styles.coachStatus}>AI-powered coaching & accountability</Text>
        </View>
      </View>

      {/* Messages */}
      <ScrollView style={styles.messagesList} contentContainerStyle={styles.messagesContent}>
        {messages.length === 0 && (
          <View style={styles.welcomeMsg}>
            <Text style={styles.welcomeText}>
              Hi! I'm your Vivari coach. I'm here to help you stay motivated, organized, and on track with your goals. What's on your mind?
            </Text>
          </View>
        )}
        {messages.map((msg: any, i: number) => (
          <View
            key={i}
            style={[
              styles.messageBubble,
              msg.role === 'user' ? styles.userBubble : styles.assistantBubble,
            ]}
          >
            <Text style={[styles.messageText, msg.role === 'user' && styles.userText]}>
              {msg.text}
            </Text>
          </View>
        ))}
        {loading && (
          <View style={[styles.messageBubble, styles.assistantBubble]}>
            <Text style={styles.messageText}>Thinking...</Text>
          </View>
        )}
      </ScrollView>

      {/* Suggestions */}
      {messages.length <= 1 && (
        <View style={styles.suggestionsContainer}>
          <Text style={styles.suggestionsLabel}>Try asking:</Text>
          <View style={styles.suggestionsRow}>
            {suggestions.map((s) => (
              <TouchableOpacity key={s} style={styles.suggestionChip} onPress={() => sendMsg(s)} activeOpacity={0.7}>
                <Text style={styles.suggestionText}>{s}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {/* Input */}
      <View style={styles.inputContainer}>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder="Ask your coach anything..."
            placeholderTextColor={Colors.textDisabled}
            onSubmitEditing={() => sendMsg(input)}
            multiline
          />
          <TouchableOpacity
            style={[styles.sendBtn, (!input.trim() || loading) && styles.sendBtnDisabled]}
            onPress={() => sendMsg(input)}
            disabled={!input.trim() || loading}
            activeOpacity={0.8}
          >
            <Text style={styles.sendBtnText}>Send</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  coachHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    fontFamily: Typography.fontFamily,
  },
  coachName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textHeading,
    fontFamily: Typography.fontFamily,
  },
  coachStatus: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily,
  },
  messagesList: { flex: 1 },
  messagesContent: { padding: Spacing.lg, gap: Spacing.lg },
  welcomeMsg: {
    alignSelf: 'flex-start',
    maxWidth: '80%',
  },
  welcomeText: {
    backgroundColor: Colors.surfaceSecondary,
    borderRadius: 20,
    borderBottomLeftRadius: 4,
    padding: Spacing.lg,
    fontSize: 14,
    color: Colors.textStrong,
    fontFamily: Typography.fontFamily,
    lineHeight: 20,
  },
  messageBubble: {
    maxWidth: '80%',
    borderRadius: 20,
    padding: Spacing.lg,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: Colors.primary,
    borderBottomRightRadius: 4,
  },
  assistantBubble: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.surfaceSecondary,
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 14,
    color: Colors.textStrong,
    fontFamily: Typography.fontFamily,
    lineHeight: 20,
  },
  userText: {
    color: '#FFFFFF',
  },
  suggestionsContainer: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    padding: Spacing.lg,
    backgroundColor: Colors.surface,
  },
  suggestionsLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.textSecondary,
    fontFamily: Typography.fontFamily,
    marginBottom: Spacing.sm,
  },
  suggestionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  suggestionChip: {
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  suggestionText: {
    fontSize: 12,
    color: Colors.textBody,
    fontFamily: Typography.fontFamily,
  },
  inputContainer: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    padding: Spacing.lg,
    backgroundColor: Colors.surface,
  },
  inputRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    fontSize: 14,
    color: Colors.textStrong,
    fontFamily: Typography.fontFamily,
    maxHeight: 100,
    minHeight: 44,
  },
  sendBtn: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 44,
  },
  sendBtnDisabled: { opacity: 0.5 },
  sendBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    fontFamily: Typography.fontFamily,
  },
});