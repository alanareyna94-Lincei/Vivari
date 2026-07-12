import { createServerFn } from "@tanstack/react-start";
import { sql } from "~/db";

// ─── Goals ─────────────────────────────────────

export const getGoals = createServerFn({ method: "GET" }).handler(async () => {
  const db = sql();
  const rows = await db`SELECT * FROM goals WHERE status = 'active' ORDER BY created_at DESC`;
  return rows.map((r: any) => ({ ...r, created_at: String(r.created_at), updated_at: String(r.updated_at), target_date: r.target_date ? String(r.target_date) : null }));
});

export const getGoalSteps = createServerFn({ method: "GET" }).handler(async () => {
  const db = sql();
  const rows = await db`SELECT id, title, progress FROM goals WHERE status = 'active'`;
  return rows.map((r: any) => ({ ...r, progress: Number(r.progress) }));
});

export const updateGoalProgress = createServerFn({ method: "POST" }).handler(async (payload: { goalId: string; progress: number }) => {
  const db = sql();
  await db`UPDATE goals SET progress = ${payload.progress}, updated_at = now() WHERE id = ${payload.goalId}`;
  return { ok: true };
});

// ─── Habits ─────────────────────────────────────

export const getHabits = createServerFn({ method: "GET" }).handler(async () => {
  const db = sql();
  const rows = await db`SELECT * FROM habits ORDER BY created_at ASC`;
  return rows.map((r: any) => ({ ...r, days_of_week: r.days_of_week ? JSON.parse(r.days_of_week) : null }));
});

export const createHabit = createServerFn({ method: "POST" }).handler(async (payload: { title: string; frequency: string }) => {
  const db = sql();
  await db`INSERT INTO habits (user_id, title, frequency) VALUES ('seed-user', ${payload.title}, ${payload.frequency})`;
  return { ok: true };
});

export const logHabit = createServerFn({ method: "POST" }).handler(async (payload: { habitId: string; date: string }) => {
  const db = sql();
  await db`INSERT INTO habit_logs (habit_id, date) VALUES (${payload.habitId}, ${payload.date}) ON CONFLICT (habit_id, date) DO UPDATE SET completed = NOT habit_logs.completed`;
  return { ok: true };
});

// ─── Tasks / Planner ────────────────────────────

export const getTodaysTasks = createServerFn({ method: "GET" }).handler(async () => {
  const db = sql();
  const rows = await db`SELECT * FROM tasks WHERE scheduled_date::date = CURRENT_DATE AND user_id = 'seed-user' ORDER BY scheduled_date ASC`;
  return rows.map((r: any) => ({ ...r, scheduled_date: r.scheduled_date ? String(r.scheduled_date) : null, due_date: r.due_date ? String(r.due_date) : null }));
});

export const createTask = createServerFn({ method: "POST" }).handler(async (payload: { title: string; scheduled_date?: string; duration_minutes?: number; priority?: string }) => {
  const db = sql();
  await db`INSERT INTO tasks (user_id, title, scheduled_date, duration_minutes, priority) VALUES ('seed-user', ${payload.title}, ${payload.scheduled_date || null}, ${payload.duration_minutes || null}, ${payload.priority || 'medium'})`;
  return { ok: true };
});

export const getWeeklyEvents = createServerFn({ method: "GET" }).handler(async () => {
  const db = sql();
  const rows = await db`SELECT id, title, scheduled_date as time, CASE WHEN category = 'meeting' THEN 'meeting' ELSE 'task' END as type FROM tasks WHERE scheduled_date >= date_trunc('week', CURRENT_DATE) AND scheduled_date < date_trunc('week', CURRENT_DATE) + interval '1 week' AND user_id = 'seed-user' ORDER BY scheduled_date`;
  return rows.map((r: any) => ({ ...r, time: String(r.time) }));
});

// ─── Journal ────────────────────────────────────

export const getJournalEntries = createServerFn({ method: "GET" }).handler(async () => {
  const db = sql();
  const rows = await db`SELECT id, content, prompt, sentiment, created_at FROM journal_entries WHERE user_id = 'seed-user' ORDER BY created_at DESC LIMIT 10`;
  return rows.map((r: any) => ({ ...r, created_at: String(r.created_at) }));
});

export const createJournalEntry = createServerFn({ method: "POST" }).handler(async (payload: { content: string; prompt?: string; sentiment?: string }) => {
  const db = sql();
  await db`INSERT INTO journal_entries (user_id, content, prompt, sentiment) VALUES ('seed-user', ${payload.content}, ${payload.prompt || null}, ${payload.sentiment || 'neutral'})`;
  return { ok: true };
});

// ─── Coaching ───────────────────────────────────

export const getCoachingMessages = createServerFn({ method: "GET" }).handler(async () => {
  const db = sql();
  const sessionRows = await db`SELECT id FROM coaching_sessions WHERE user_id = 'seed-user' ORDER BY created_at DESC LIMIT 1`;
  if (sessionRows.length === 0) return [];
  const msgs = await db`SELECT id, role, content, created_at FROM coaching_messages WHERE session_id = ${sessionRows[0].id} ORDER BY created_at ASC`;
  return msgs.map((r: any) => ({ ...r, created_at: String(r.created_at) }));
});

export const sendCoachingMessage = createServerFn({ method: "POST" }).handler(async (payload: { content: string }) => {
  const db = sql();
  let sessionRows = await db`SELECT id FROM coaching_sessions WHERE user_id = 'seed-user' ORDER BY created_at DESC LIMIT 1`;
  let sessionId: string;
  if (sessionRows.length === 0) {
    const res = await db`INSERT INTO coaching_sessions (user_id, title) VALUES ('seed-user', 'Chat session') RETURNING id`;
    sessionId = res[0].id;
  } else {
    sessionId = sessionRows[0].id;
  }
  await db`INSERT INTO coaching_messages (session_id, role, content) VALUES (${sessionId}, 'user', ${payload.content})`;
  await db`UPDATE coaching_sessions SET message_count = message_count + 1, updated_at = now() WHERE id = ${sessionId}`;
  return { ok: true, sessionId };
});

// ─── Dashboard ──────────────────────────────────

export const getDashboardStats = createServerFn({ method: "GET" }).handler(async () => {
  const db = sql();
  const [tasks] = await db`SELECT COUNT(*) as total, COUNT(*) FILTER (WHERE status = 'completed') as done FROM tasks WHERE scheduled_date::date = CURRENT_DATE AND user_id = 'seed-user'`;
  const [habits] = await db`SELECT COUNT(*) as total, COUNT(*) FILTER (WHERE streak > 0) as active FROM habits WHERE user_id = 'seed-user'`;
  const [goals] = await db`SELECT COUNT(*) as total FROM goals WHERE status = 'active' AND user_id = 'seed-user'`;
  const [journal] = await db`SELECT COUNT(*) as total FROM journal_entries WHERE user_id = 'seed-user' AND date_trunc('month', created_at) = date_trunc('month', CURRENT_DATE)`;
  return {
    tasksTotal: Number(tasks.total), tasksDone: Number(tasks.done),
    habitsTotal: Number(habits.total), habitsActive: Number(habits.active),
    goalsTotal: Number(goals.total),
    journalTotal: Number(journal.total),
  };
});
