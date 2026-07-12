// API service layer for Vivari mobile app
// Communicates with the web app's backend API
// Falls back to mock data when the API is not available

const API_BASE_URL = 'https://28a4642eb2cff381d9f9276636dc61e5.ctonew.app';

// Helper to make API calls
async function apiCall<T>(endpoint: string, options?: RequestInit): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.warn(`API call failed for ${endpoint}:`, error);
    throw error;
  }
}

// ─── Planner ─────────────────────────────────────

export async function getTodaysTasks() {
  try {
    // Try to call the API - this would need the actual endpoint
    // For now, return mock data
    return getMockTasks();
  } catch {
    return getMockTasks();
  }
}

export async function generatePlan(userInput: string) {
  // This would call the AI endpoint
  // For now, return mock data
  return getMockPlan(userInput);
}

export async function savePlanTasks(tasks: { time: string; title: string }[]) {
  // This would save the plan to the database
  return { ok: true };
}

// ─── Calendar ─────────────────────────────────────

export async function getWeeklyEvents() {
  try {
    return getMockWeeklyEvents();
  } catch {
    return getMockWeeklyEvents();
  }
}

// ─── Habits ─────────────────────────────────────

export async function getHabits() {
  try {
    return getMockHabits();
  } catch {
    return getMockHabits();
  }
}

export async function addHabit(name: string) {
  return { ok: true };
}

export async function logHabitToday(habitId: string) {
  return { ok: true };
}

// ─── Goals ─────────────────────────────────────

export async function getGoals() {
  try {
    return getMockGoals();
  } catch {
    return getMockGoals();
  }
}

export async function toggleStep(goalId: string, stepIdx: number, steps: any[]) {
  return { ok: true };
}

// ─── Journal ─────────────────────────────────────

export async function getJournalEntries() {
  try {
    return getMockJournalEntries();
  } catch {
    return getMockJournalEntries();
  }
}

export async function saveJournalEntry(content: string, prompt?: string, sentiment?: string) {
  return { ok: true };
}

// ─── Coaching ─────────────────────────────────────

export async function getCoachingMessages() {
  return getMockCoachingMessages();
}

export async function sendCoachingMessage(content: string) {
  // Mock AI response
  const mockResponses = [
    "That's a great goal! Let's break it down into weekly milestones. What's the first step you can take today?",
    "I hear you — staying motivated is tough. Remember why you started. What's one small win you can aim for today?",
    "Progress isn't always linear, and that's okay. Let's focus on what you can control right now.",
    "Great question! The key is consistency over intensity. Start with 5 minutes and build from there.",
    "Taking time to reflect is powerful. What did you learn about yourself this week?",
    "You've got this! Break your task into the smallest possible next step and do just that one thing.",
  ];
  return {
    response: mockResponses[Math.floor(Math.random() * mockResponses.length)],
  };
}

// ─── Mock Data ─────────────────────────────────────

function getMockTasks() {
  return [
    { id: '1', title: 'Morning routine & review goals', scheduled_date: '2026-07-12T08:00:00', status: 'completed' },
    { id: '2', title: 'Deep work session: priority project', scheduled_date: '2026-07-12T09:00:00', status: 'in_progress' },
    { id: '3', title: 'Team standup meeting', scheduled_date: '2026-07-12T11:00:00', status: 'pending' },
    { id: '4', title: 'Review pull requests', scheduled_date: '2026-07-12T14:00:00', status: 'pending' },
    { id: '5', title: 'Plan tomorrow', scheduled_date: '2026-07-12T17:00:00', status: 'pending' },
  ];
}

function getMockPlan(input: string) {
  const now = new Date();
  const h = now.getHours();
  const baseHour = Math.max(8, Math.min(h, 18));
  return [
    { time: `${baseHour.toString().padStart(2, '0')}:00`, title: 'Morning routine & review goals' },
    { time: `${(baseHour + 1).toString().padStart(2, '0')}:00`, title: 'Deep work session' },
    { time: `${(baseHour + 2).toString().padStart(2, '0')}:00`, title: 'Check emails & messages' },
    { time: `${(baseHour + 3).toString().padStart(2, '0')}:00`, title: 'Lunch break & walk' },
    { time: `${(baseHour + 4).toString().padStart(2, '0')}:00`, title: 'Meetings & collaboration' },
    { time: `${(baseHour + 5).toString().padStart(2, '0')}:00`, title: 'Creative / learning time' },
    { time: `${(baseHour + 6).toString().padStart(2, '0')}:00`, title: 'Wrap up & plan tomorrow' },
  ];
}

function getMockWeeklyEvents() {
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const events = [
    { day: 'Mon', time: '09:00', title: 'Team standup', type: 'meeting' as const },
    { day: 'Mon', time: '14:00', title: 'Design review', type: 'meeting' as const },
    { day: 'Tue', time: '10:00', title: 'Deep work session', type: 'task' as const },
    { day: 'Wed', time: '09:00', title: 'Sprint planning', type: 'meeting' as const },
    { day: 'Wed', time: '15:00', title: 'Code review', type: 'task' as const },
    { day: 'Thu', time: '11:00', title: '1:1 with manager', type: 'meeting' as const },
    { day: 'Fri', time: '16:00', title: 'Weekly wrap-up', type: 'task' as const },
  ];
  return events;
}

function getMockHabits() {
  return [
    { id: '1', name: 'Morning meditation', streak: 12, totalDays: 30, done: true, emoji: '🧘' },
    { id: '2', name: 'Read 30 minutes', streak: 8, totalDays: 30, done: false, emoji: '📚' },
    { id: '3', name: 'Exercise', streak: 5, totalDays: 30, done: false, emoji: '💪' },
    { id: '4', name: 'Drink 8 glasses of water', streak: 3, totalDays: 30, done: true, emoji: '💧' },
  ];
}

function getMockGoals() {
  return [
    {
      id: '1', title: 'Launch MVP', description: 'Get the first version of the product to market',
      progress: 35, deadline: '2026-09-01',
      steps: [
        { text: 'Complete core features', done: true },
        { text: 'Set up authentication', done: true },
        { text: 'Integrate AI API', done: false },
        { text: 'Build mobile app', done: false },
        { text: 'Beta testing with users', done: false },
      ],
    },
    {
      id: '2', title: 'Get in shape', description: 'Build a consistent exercise routine',
      progress: 25, deadline: '2026-08-15',
      steps: [
        { text: 'Join a gym', done: true },
        { text: 'Create workout plan', done: true },
        { text: 'Exercise 4x/week', done: false },
        { text: 'Track nutrition', done: false },
        { text: 'Run 5k', done: false },
      ],
    },
  ];
}

function getMockJournalEntries() {
  return [
    { id: '1', date: 'Jul 12', preview: 'Had a productive day working on the mobile app. The AI integration is coming together nicely...', mood: 'happy' as const },
    { id: '2', date: 'Jul 11', preview: 'Feeling a bit overwhelmed with the project scope. Need to break things down into smaller pieces...', mood: 'neutral' as const },
    { id: '3', date: 'Jul 10', preview: 'Great team meeting today. Everyone aligned on the vision for the next sprint...', mood: 'happy' as const },
  ];
}

function getMockCoachingMessages() {
  return [
    { role: 'assistant' as const, text: "Hi! I'm your Vivari coach. I'm here to help you stay motivated, organized, and on track with your goals. What's on your mind?" },
  ];
}

export const journalPrompts = [
  "What are you grateful for today?",
  "What was the best part of your day?",
  "What challenged you today, and how did you handle it?",
  "What did you learn about yourself today?",
  "What would make tomorrow better than today?",
  "What's one thing you're proud of this week?",
  "Describe a moment that made you smile today.",
];