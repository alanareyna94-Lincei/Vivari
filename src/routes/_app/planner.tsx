import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { createServerFn } from "@tanstack/react-start";
import { sql } from "~/db";
import { generatePlan } from "~/lib/ai";

const getTodaysTasks = createServerFn({ method: "GET" }).handler(async () => {
  const db = sql();
  const rows = await db`SELECT id, title, scheduled_date, status FROM tasks WHERE scheduled_date::date = CURRENT_DATE AND user_id = 'seed-user' ORDER BY scheduled_date ASC`;
  return rows.map((r: any) => ({ ...r, scheduled_date: r.scheduled_date ? String(r.scheduled_date) : "" }));
});

const savePlanTasks = createServerFn({ method: "POST" }).handler(async (payload: { tasks: { time: string; title: string }[] }) => {
  const db = sql();
  for (const t of payload.tasks) {
    await db`INSERT INTO tasks (user_id, title, scheduled_date, ai_suggested) VALUES ('seed-user', ${t.title}, CURRENT_DATE::timestamp + ${t.time}::interval, true)`;
  }
  return { ok: true };
});

export const Route = createFileRoute("/_app/planner")({
  component: Planner,
  loader: async () => getTodaysTasks(),
});

function Planner() {
  const [input, setInput] = useState("");
  const [plan, setPlan] = useState<{ time: string; title: string }[] | null>(null);
  const tasks = Route.useLoaderData();

  const generatePlanAction = async () => {
    const result = await generatePlan(input);
    setPlan(result);
    try { await savePlanTasks({ tasks: result }); } catch {}
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">AI Planner</h1>
        <p className="mt-1 text-gray-600 dark:text-gray-400">Describe your week or day, and Vivari will build a plan for you.</p>
      </div>

      {/* Today's tasks from DB */}
      {tasks.length > 0 && (
        <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
          <h2 className="mb-3 text-sm font-semibold text-gray-500 uppercase tracking-wide">Today's Schedule</h2>
          <div className="divide-y divide-gray-100 dark:divide-gray-800">
            {tasks.map((t: any) => (
              <div key={t.id} className="flex items-center gap-3 py-2 text-sm">
                <span className="font-mono text-xs text-gray-400">{t.scheduled_date ? new Date(t.scheduled_date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : ""}</span>
                <span className={t.status === "completed" ? "text-gray-400 line-through" : "text-gray-900 dark:text-gray-100"}>{t.title}</span>
                {t.status === "completed" && <span className="ml-auto text-emerald-500 text-xs">Done</span>}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">What do you need to accomplish?</label>
        <div className="mt-2 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='e.g. "Plan my week — I have a project deadline Friday and two team meetings"'
            className="block flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100 dark:placeholder-gray-500"
          />
          <button onClick={generatePlanAction} disabled={!input.trim()} className="rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500 disabled:opacity-50">Generate</button>
        </div>
      </div>

      {plan && (
        <div className="rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center border-b p-5 dark:border-gray-800">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Suggested Schedule</h2>
            <span className="ml-3 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">AI Generated</span>
          </div>
          <div className="divide-y divide-gray-100 dark:divide-gray-800">
            {plan.map((item) => (
              <div key={item.time} className="flex items-center gap-4 px-5 py-3">
                <span className="w-14 text-xs font-mono font-medium text-gray-500 dark:text-gray-400">{item.time}</span>
                <span className="flex-1 text-sm text-gray-900 dark:text-gray-100">{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {!plan && tasks.length === 0 && (
        <div className="rounded-xl border border-dashed border-gray-300 p-12 text-center dark:border-gray-700">
          <p className="text-sm text-gray-500">Describe your priorities above and let Vivari create a tailored schedule.</p>
        </div>
      )}
    </div>
  );
}