import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { createServerFn } from "@tanstack/react-start";
import { sql } from "~/db";

const getGoalsData = createServerFn({ method: "GET" }).handler(async () => {
  const db = sql();
  const rows = await db`SELECT id, title, description, progress, target_date FROM goals WHERE user_id = 'seed-user' AND status = 'active' ORDER BY created_at DESC`;
  return rows.map((r: any) => ({
    id: r.id, title: r.title, description: r.description || "",
    progress: Number(r.progress), deadline: r.target_date ? String(r.target_date) : "",
    steps: JSON.parse(r.ai_generated_steps || "[]"),
  }));
});

const toggleStep = createServerFn({ method: "POST" }).handler(async (payload: { goalId: string; stepIdx: number; steps: any[] }) => {
  const db = sql();
  const newSteps = payload.steps.map((s: any, i: number) => i === payload.stepIdx ? { ...s, done: !s.done } : s);
  const doneCount = newSteps.filter((s: any) => s.done).length;
  const progress = Math.round((doneCount / newSteps.length) * 100);
  await db`UPDATE goals SET ai_generated_steps = ${JSON.stringify(newSteps)}, progress = ${progress}, updated_at = now() WHERE id = ${payload.goalId}`;
  return { ok: true };
});

export const Route = createFileRoute("/_app/goals")({
  component: Goals,
  loader: () => getGoalsData(),
});

function Goals() {
  const [goals, setGoals] = useState<any[]>(Route.useLoaderData());

  const handleToggle = async (goalId: string, stepIdx: number) => {
    const goal = goals.find((g: any) => g.id === goalId);
    if (!goal) return;
    await toggleStep({ goalId, stepIdx, steps: goal.steps });
    const updated = await getGoalsData();
    setGoals(updated);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">Goals</h1>
          <p className="mt-1 text-gray-600 dark:text-gray-400">Set ambitious goals. Vivari breaks them into manageable steps.</p>
        </div>
        <button className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500">+ New Goal</button>
      </div>
      <div className="space-y-6">
        {goals.map((goal: any) => (
          <div key={goal.id} className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{goal.title}</h2>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{goal.description}</p>
                {goal.deadline && <p className="mt-1 text-xs text-gray-400">Deadline: {goal.deadline}</p>}
              </div>
              <div className="flex items-center gap-3">
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{goal.progress}%</p>
                <div className="h-14 w-14">
                  <svg viewBox="0 0 36 36" className="h-14 w-14">
                    <path className="stroke-gray-200 dark:stroke-gray-700" fill="none" strokeWidth="3" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    <path className="stroke-emerald-500" fill="none" strokeWidth="3" strokeDasharray={`${goal.progress}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="mt-5 space-y-2">
              {(goal.steps || []).map((step: any, idx: number) => (
                <label key={idx} className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <input type="checkbox" checked={step.done} onChange={() => handleToggle(goal.id, idx)}
                    className="h-4 w-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500 dark:border-gray-600" />
                  <span className={`text-sm ${step.done ? 'text-gray-400 line-through' : 'text-gray-900 dark:text-gray-100'}`}>{step.text}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}