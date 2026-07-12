// Types matching the web app's API response shapes

export interface Task {
  id: string;
  title: string;
  scheduled_date: string;
  status: string;
  duration_minutes?: number;
  priority?: string;
}

export interface Habit {
  id: string;
  name: string;
  streak: number;
  totalDays: number;
  done: boolean;
  emoji: string;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  progress: number;
  deadline: string;
  steps: GoalStep[];
}

export interface GoalStep {
  text: string;
  done: boolean;
}

export interface JournalEntry {
  id: string;
  date: string;
  preview: string;
  mood: 'happy' | 'sad' | 'neutral';
}

export interface CoachingMessage {
  role: 'user' | 'assistant';
  text: string;
}

export interface CalendarEvent {
  day: string;
  time: string;
  title: string;
  type: 'meeting' | 'task';
}

export interface PlanItem {
  time: string;
  title: string;
}

export interface DashboardStats {
  tasksTotal: number;
  tasksDone: number;
  habitsTotal: number;
  habitsActive: number;
  goalsTotal: number;
  journalTotal: number;
}

export interface JournalAnalysis {
  sentiment: string;
  sentimentScore: number;
  insight: string;
  suggestedPrompt: string;
}