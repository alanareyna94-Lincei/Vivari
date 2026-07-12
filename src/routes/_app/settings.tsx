import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/settings")({
  component: Settings,
});

function Settings() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">Settings</h1>
        <p className="mt-1 text-gray-600 dark:text-gray-400">Customize your Vivari experience.</p>
      </div>
      <div className="space-y-6">
        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Profile</h2>
          <div className="mt-4 max-w-md space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
              <input type="text" defaultValue="Alex" className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
              <input type="email" defaultValue="alex@example.com" className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100" />
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Preferences</h2>
          <div className="mt-4 space-y-4">
            {[
              { label: "Daily morning plan", desc: "Receive an AI-generated daily plan each morning" },
              { label: "Habit reminders", desc: "Get gentle nudges for your habits throughout the day" },
              { label: "Weekly goal review", desc: "Weekly summary of your goal progress" },
              { label: "Journal prompts", desc: "Daily AI journaling prompts based on your mood" },
            ].map((pref) => (
              <label key={pref.label} className="flex items-center gap-3">
                <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500 dark:border-gray-600" />
                <div>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{pref.label}</span>
                  <p className="text-xs text-gray-500">{pref.desc}</p>
                </div>
              </label>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">AI Integration</h2>
          <div className="mt-4 max-w-md">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">OpenAI API Key</label>
            <input type="password" placeholder="sk-..." className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100 dark:placeholder-gray-500" />
            <p className="mt-1 text-xs text-gray-500">Used for AI planning, coaching, and journal insights.</p>
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Plan</h2>
          <div className="mt-4 flex items-center gap-3 rounded-lg bg-emerald-50 px-4 py-3 dark:bg-emerald-950/30">
            <span className="rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">Free</span>
            <p className="text-sm text-gray-700 dark:text-gray-300">Basic planning, habits, and journaling. Upgrade for unlimited AI coaching and advanced analytics.</p>
            <a href="#" className="ml-auto whitespace-nowrap text-sm font-medium text-emerald-600 hover:text-emerald-500 dark:text-emerald-400">Upgrade &rarr;</a>
          </div>
        </div>
        <div className="flex justify-end">
          <button className="rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500">Save Settings</button>
        </div>
      </div>
    </div>
  );
}