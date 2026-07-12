import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Home,
});

const features = [
  {
    title: "AI Planning Assistant",
    desc: "Just tell it what you need — 'Plan my week' — and Vivari intelligently schedules your time.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    title: "Smart Calendar",
    desc: "Everything in one place — tasks, events, habits, and goals. Your life, unified.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
      </svg>
    ),
  },
  {
    title: "Habit Tracker",
    desc: "Build routines that stick. Gentle AI nudges keep you on track without the guilt.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Goal Management",
    desc: "Set big goals. Vivari breaks them into actionable steps and tracks your progress.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
      </svg>
    ),
  },
  {
    title: "AI Journaling",
    desc: "Reflect with purpose. AI-prompted journaling with sentiment insights to know yourself better.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
      </svg>
    ),
  },
  {
    title: "AI Coach",
    desc: "Your personal coach for motivation, accountability, and guidance. Always there when you need it.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
      </svg>
    ),
  },
];

const steps = [
  { step: "01", title: "Connect your life", desc: "Sync your calendars, import your goals. Vivari learns your patterns." },
  { step: "02", title: "Plan with AI", desc: "Tell Vivari what you want to accomplish. It plans your days, weeks, and months." },
  { step: "03", title: "Stay on track", desc: "Get gentle nudges, celebrate wins, and keep moving forward — every day." },
];

function Home() {
  return (
    <div className="min-h-screen">
      {/* ── Navigation ── */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8">
          <a href="/" className="flex items-center gap-2.5">
            <img src="/vivari-mark.svg" alt="Vivari" className="h-8 w-8" />
            <span className="text-lg font-bold tracking-tight text-slate-800">Vivari</span>
          </a>
          <div className="flex items-center gap-4">
            <a href="#features" className="hidden text-sm font-medium text-slate-500 transition-colors hover:text-slate-800 sm:block">Features</a>
            <a href="#how-it-works" className="hidden text-sm font-medium text-slate-500 transition-colors hover:text-slate-800 sm:block">How it works</a>
            <a href="/sign-in" className="hidden text-sm font-medium text-slate-600 transition-colors hover:text-slate-800 sm:block">Sign in</a>
            <a href="/sign-up" className="rounded-xl bg-vivari-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-vivari-600 active:scale-[0.97]">
              Get Started Free
            </a>
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden">
        {/* Background gradiant */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-vivari-50/50 blur-3xl" />
          <div className="absolute -bottom-40 left-0 h-[400px] w-[400px] rounded-full bg-amber-50/30 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-6 pb-24 pt-16 sm:px-8 sm:pt-20 lg:pt-28">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-vivari-200 bg-vivari-50 px-4 py-1.5 text-sm font-medium text-vivari-700">
              <span className="h-1.5 w-1.5 rounded-full bg-vivari-500" />
              AI Life Planner — Coming Soon
            </div>
            <h1 className="text-balance text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Your life,{" "}
              <span className="bg-gradient-to-r from-vivari-500 to-vivari-600 bg-clip-text text-transparent">
                intelligently
              </span>{" "}
              planned
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-500 sm:text-xl">
              One intelligent assistant for your schedule, habits, goals, journaling, and growth.
              No more juggling five apps. Just Vivari.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a href="/sign-up" className="rounded-xl bg-vivari-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-vivari-500/25 transition-all hover:bg-vivari-600 hover:shadow-xl hover:shadow-vivari-500/30 active:scale-[0.97]">
                Get Started Free
              </a>
              <a href="/sign-in" className="rounded-xl border border-slate-200 bg-white px-8 py-3.5 text-base font-semibold text-slate-700 shadow-sm transition-all hover:border-slate-300 hover:bg-slate-50 active:scale-[0.97]">
                Sign In &rarr;
              </a>
            </div>
          </div>

          {/* App preview mockup */}
          <div className="mx-auto mt-16 max-w-5xl">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-hero">
              <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/50 px-5 py-3">
                <div className="h-3 w-3 rounded-full bg-red-400" />
                <div className="h-3 w-3 rounded-full bg-amber-400" />
                <div className="h-3 w-3 rounded-full bg-emerald-400" />
                <span className="ml-3 text-xs font-medium text-slate-400">Vivari — Your AI Life Planner</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-5">
                {/* Sidebar */}
                <div className="hidden border-r border-slate-100 bg-slate-50/30 p-4 md:block">
                  <div className="space-y-1">
                    {["Dashboard", "Calendar", "Tasks", "Habits", "Goals", "Journal", "Coach"].map((item) => (
                      <div key={item} className={`rounded-lg px-3 py-2 text-sm font-medium ${item === "Dashboard" ? "bg-vivari-100 text-vivari-700" : "text-slate-500 hover:bg-slate-100"}`}>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                {/* Main content */}
                <div className="col-span-3 p-6 md:p-8">
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-semibold text-slate-800">Good morning, Alex 👋</h2>
                      <p className="text-sm text-slate-400">Here's your day, intelligently planned.</p>
                    </div>
                    <div className="flex items-center gap-2 rounded-full bg-vivari-50 px-3 py-1.5 text-xs font-medium text-vivari-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-vivari-500" />
                      3 tasks today
                    </div>
                  </div>
                  {/* Timeline */}
                  <div className="space-y-4">
                    {[
                      { time: "9:00 AM", title: "Morning planning session", type: "focus" },
                      { time: "10:30 AM", title: "Review Q2 goals", type: "work" },
                      { time: "12:00 PM", title: "Lunch break — take a walk", type: "wellness" },
                      { time: "2:00 PM", title: "Deep work: Project alpha", type: "focus" },
                      { time: "4:00 PM", title: "Gym — upper body", type: "habit" },
                      { time: "7:00 PM", title: "Evening journal reflection", type: "journal" },
                    ].map((item) => (
                      <div key={item.time} className="flex items-center gap-4">
                        <div className="w-16 text-right text-xs font-medium text-slate-400">{item.time}</div>
                        <div className="h-px flex-1 border-t border-dashed border-slate-200" />
                        <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white px-4 py-2.5 shadow-sm">
                          <span className={`h-2 w-2 rounded-full ${
                            item.type === "focus" ? "bg-vivari-500" :
                            item.type === "work" ? "bg-blue-400" :
                            item.type === "wellness" ? "bg-amber-400" :
                            item.type === "habit" ? "bg-violet-400" : "bg-rose-400"
                          }`} />
                          <span className="text-sm font-medium text-slate-700">{item.title}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="border-t border-slate-100 bg-slate-50/50">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Everything you need. Nothing you don't.
            </h2>
            <p className="mt-4 text-lg text-slate-500">
              Six powerful tools, one beautiful experience. Replace your stack with Vivari.
            </p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-vivari-200 hover:shadow-elevated"
              >
                <div className="mb-4 inline-flex rounded-xl bg-vivari-50 p-3 text-vivari-600 transition-colors group-hover:bg-vivari-100">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-800">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how-it-works" className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              From chaos to clarity in three steps
            </h2>
            <p className="mt-4 text-lg text-slate-500">
              Getting started with Vivari is simple. Your AI Life Planner does the heavy lifting.
            </p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.step} className="relative text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-vivari-50 text-xl font-bold text-vivari-600">
                  {s.step}
                </div>
                <h3 className="text-xl font-semibold text-slate-800">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-vivari-600 via-vivari-500 to-emerald-500">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
        </div>
        <div className="mx-auto max-w-4xl px-6 py-20 text-center sm:py-28">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to simplify your life?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
            Join the waitlist for early access. Be the first to experience the AI Life Planner.
          </p>
          <div className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 rounded-xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm text-white placeholder-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/30"
            />
            <button className="rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-vivari-600 shadow-sm transition-all hover:bg-white/90 active:scale-[0.97]">
              Get Early Access
            </button>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row sm:px-8">
          <div className="flex items-center gap-2.5">
            <img src="/vivari-mark.svg" alt="Vivari" className="h-6 w-6" />
            <span className="text-sm font-semibold text-slate-600">Vivari</span>
          </div>
          <p className="text-xs text-slate-400">
            &copy; {new Date().getFullYear()} Vivari. Your life, intelligently planned.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-slate-400 transition-colors hover:text-slate-600">Privacy</a>
            <a href="#" className="text-xs text-slate-400 transition-colors hover:text-slate-600">Terms</a>
            <a href="#" className="text-xs text-slate-400 transition-colors hover:text-slate-600">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}