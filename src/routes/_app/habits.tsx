import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { createServerFn } from "@tanstack/react-start";
import { sql } from "~/db";

const getHabitsData = createServerFn({ method: "GET" }).handler(async () => {
  const db = sql();
  const rows = await db`SELECT h.*, 
    (SELECT COUNT(*) FROM habit_logs hl WHERE hl.habit_id = h.id AND hl.completed = true AND hl.date >= CURRENT_DATE - INTERVAL '30 days') as logs_30d,
    (SELECT COUNT(*) FROM habit_logs hl WHERE hl.habit_id = h.id AND hl.date = CURRENT_DATE) as logged_today
  FROM habits h WHERE h.user_id = 'seed-user' ORDER BY h.created_at ASC`;
  return rows.map((r: any) => ({ 
    id: r.id, name: r.title, streak: Number(r.streak), totalDays: 30,
    done: Boolean(r.logged_today), emoji: r.icon || "⭐",
  }));
});

const addHabit = createServerFn({ method: "POST" }).handler(async (payload: { name: string }) => {
  const db = sql();
  await db`INSERT INTO habits (user_id, title, frequency) VALUES ('seed-user', ${payload.name}, 'daily')`;
  return { ok: true };
});

const logHabitToday = createServerFn({ method: "POST" }).handler(async (payload: { habitId: string }) => {
  const db = sql();
  const today = new Date().toISOString().split("T")[0];
  await db`INSERT INTO habit_logs (habit_id, date) VALUES (${payload.habitId}, ${today}) ON CONFLICT (habit_id, date) DO UPDATE SET completed = NOT habit_logs.completed`;
  return { ok: true };
});

export const Route = createFileRoute("/_app/habits")({
  component: Habits,
  loader: () => getHabitsData(),
});

function Habits() {
  const [habits, setHabits] = useState<any[]>(Route.useLoaderData());
  const [newHabit, setNewHabit] = useState("");

  const handleAdd = async () => {
    if (!newHabit.trim()) return;
    await addHabit({ name: newHabit });
    const updated = await getHabitsData();
    setHabits(updated);
    setNewHabit("");
  };

  const handleLog = async (habitId: string) => {
    await logHabitToday({ habitId });
    const updated = await getHabitsData();
    setHabits(updated);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">Habit Tracker</h1>
        <p className="mt-1 text-gray-600 dark:text-gray-400">Build positive routines, one day at a time.</p>
      </div>
      <div className="flex gap-2">
        <input type="text" value={newHabit} onChange={(e) => setNewHabit(e.target.value)}
          placeholder="Add a new habit..."
          className="block flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100 dark:placeholder-gray-500"
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
        />
        <button onClick={handleAdd} className="rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500">Add</button>
      </div>
      <div className="space-y-3">
        {habits.map((habit: any) => (
          <div key={habit.id} className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
            <div className="flex items-center gap-4">
              <span className="text-2xl">{habit.emoji}</span>
              <div className="flex-1">
                <h3 className="font-medium text-gray-900 dark:text-gray-100">{habit.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{habit.streak}-day streak</p>
              </div>
              <button onClick={() => handleLog(habit.id)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${habit.done ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300" : "bg-gray-100 text-gray-600 hover:bg-emerald-50 dark:bg-gray-800 dark:text-gray-400"}`}>
                {habit.done ? "Done ✓" : "Log Today"}
              </button>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
              <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${Math.min((habit.streak / 30) * 100, 100)}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}