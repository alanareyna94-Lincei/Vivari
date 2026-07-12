import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { createServerFn } from "@tanstack/react-start";
import { sql } from "~/db";

const getEntries = createServerFn({ method: "GET" }).handler(async () => {
  const db = sql();
  const rows = await db`SELECT id, content, prompt, sentiment, created_at FROM journal_entries WHERE user_id = 'seed-user' ORDER BY created_at DESC LIMIT 10`;
  return rows.map((r: any) => ({
    id: r.id, date: r.created_at ? new Date(r.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "",
    preview: r.content?.substring(0, 120) + (r.content?.length > 120 ? "..." : ""),
    mood: r.sentiment === "positive" ? "happy" : r.sentiment === "negative" ? "sad" : "neutral",
  }));
});

const saveEntry = createServerFn({ method: "POST" }).handler(async (payload: { content: string; prompt?: string; sentiment?: string }) => {
  const db = sql();
  await db`INSERT INTO journal_entries (user_id, content, prompt, sentiment) VALUES ('seed-user', ${payload.content}, ${payload.prompt || null}, ${payload.sentiment || 'neutral'})`;
  return { ok: true };
});

export const Route = createFileRoute("/_app/journal")({
  component: Journal,
  loader: () => getEntries(),
});

const prompts = [
  "What are you grateful for today?",
  "What was the best part of your day?",
  "What challenged you today, and how did you handle it?",
  "What did you learn about yourself today?",
  "What would make tomorrow better than today?",
];

function Journal() {
  const [entries, setEntries] = useState<any[]>(Route.useLoaderData());
  const [content, setContent] = useState("");
  const [prompt, setPrompt] = useState(prompts[0]);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!content.trim()) return;
    setSaving(true);
    await saveEntry({ content, prompt });
    const updated = await getEntries();
    setEntries(updated);
    setContent("");
    setSaving(false);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">Journal</h1>
        <p className="mt-1 text-gray-600 dark:text-gray-400">Reflect, grow, and discover patterns in your thoughts.</p>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700 dark:bg-amber-900 dark:text-amber-300">AI Prompt</span>
          <p className="flex-1 text-sm italic text-gray-700 dark:text-gray-300">{prompt}</p>
          <button onClick={() => setPrompt(prompts[Math.floor(Math.random() * prompts.length)])} className="text-xs text-emerald-600 hover:text-emerald-500">New prompt</button>
        </div>
        <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Start writing..." rows={6}
          className="mt-4 block w-full resize-none rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100 dark:placeholder-gray-500" />
        <div className="mt-3 flex items-center justify-between">
          <button onClick={handleSave} disabled={saving || !content.trim()}
            className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-500 disabled:opacity-50">
            {saving ? "Saving..." : "Save Entry"}
          </button>
        </div>
      </div>
      <div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Recent Entries</h2>
        <div className="mt-3 space-y-3">
          {entries.map((entry: any) => (
            <div key={entry.id} className="rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900 dark:hover:bg-gray-800/50">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{entry.date}</span>
                <span>{entry.mood === "happy" ? "😊" : entry.mood === "sad" ? "😢" : "😐"}</span>
              </div>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{entry.preview}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}