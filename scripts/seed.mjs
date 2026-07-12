import { neon } from "@neondatabase/serverless";
import { readFileSync } from "fs";

const url = process.env.DATABASE_URL;
if (!url || !url.startsWith("postgresql")) {
  console.error("DATABASE_URL must be a postgresql:// connection string");
  process.exit(1);
}

const sql = neon(url);

const user = {
  id: "seed-user",
  email: "alex@vivari.app",
  name: "Alex",
  onboarding_completed: true,
  preferences: JSON.stringify({ theme: "light", daily_plan: true, habit_reminders: true, weekly_review: true }),
};

// Seed user
await sql`INSERT INTO users (id, email, name, onboarding_completed, preferences) 
  VALUES (${user.id}, ${user.email}, ${user.name}, ${user.onboarding_completed}, ${user.preferences})
  ON CONFLICT (id) DO NOTHING`;

// Seed goals
const goals = [
  { title: "Learn TypeScript", description: "Master TypeScript for production apps", steps: [{ text: "Complete TypeScript handbook", done: true }, { text: "Build a project with generics", done: true }, { text: "Learn advanced patterns", done: false }, { text: "Contribute to an OSS TS project", done: false }] },
  { title: "Run 5K", description: "Build up to running 5km continuously", steps: [{ text: "Run 1K without stopping", done: true }, { text: "Run 2K without stopping", done: true }, { text: "Run 3K without stopping", done: false }, { text: "Run 5K without stopping", done: false }] },
];

for (const g of goals) {
  const done = g.steps.filter((s) => s.done).length;
  const progress = Math.round((done / g.steps.length) * 100);
  await sql`INSERT INTO goals (user_id, title, description, status, progress, ai_generated_steps) 
    VALUES ('seed-user', ${g.title}, ${g.description}, 'active', ${progress}, ${JSON.stringify(g.steps)})
    ON CONFLICT DO NOTHING`;
}

// Seed habits
const habits = [
  { title: "Morning meditation", icon: "🧘" },
  { title: "Read 30 minutes", icon: "📚" },
  { title: "Exercise", icon: "💪" },
  { title: "Drink 8 glasses water", icon: "💧" },
];

for (const h of habits) {
  await sql`INSERT INTO habits (user_id, title, frequency, icon, streak) 
    VALUES ('seed-user', ${h.title}, 'daily', ${h.icon}, ${Math.floor(Math.random() * 12) + 1})
    ON CONFLICT DO NOTHING`;
}

// Seed today's tasks
const todayTasks = [
  { title: "Morning review & planning", time: "09:00", priority: "medium" },
  { title: "Deep work: Project Alpha", time: "10:00", priority: "high" },
  { title: "Lunch break", time: "12:00", priority: "low" },
  { title: "Team sync", time: "14:00", priority: "high" },
  { title: "Review design mockups", time: "15:30", priority: "medium" },
  { title: "Evening reflection & journal", time: "17:30", priority: "low" },
];

const today = new Date().toISOString().split("T")[0];
for (const t of todayTasks) {
  const scheduled = `${today}T${t.time}:00`;
  await sql`INSERT INTO tasks (user_id, title, scheduled_date, priority, status) 
    VALUES ('seed-user', ${t.title}, ${scheduled}, ${t.priority}, 'pending')
    ON CONFLICT DO NOTHING`;
}

// Seed week events for calendar
const weekEvents = [
  { title: "Design critique", type: "meeting" },
  { title: "Sprint retro", type: "meeting" },
  { title: "Deep work session", type: "block" },
  { title: "Weekly planning", type: "task" },
];

// Seed journal entry
await sql`INSERT INTO journal_entries (user_id, content, prompt, sentiment) 
  VALUES ('seed-user', 'Had a productive day. Finished the project proposal and got great feedback from the team. Feeling good about the direction we are heading.', 'What are you grateful for today?', 'positive')
  ON CONFLICT DO NOTHING`;

// Seed coaching session
const sessionRes = await sql`INSERT INTO coaching_sessions (user_id, title, message_count) 
  VALUES ('seed-user', 'First coaching session', 2) RETURNING id`;

const sessionId = sessionRes[0].id;
await sql`INSERT INTO coaching_messages (session_id, role, content) VALUES 
  (${sessionId}, 'assistant', 'Hi! I am your Vivari coach. I am here to help you stay motivated, organized, and on track with your goals. What is on your mind?')`;

console.log("✅ Seed data inserted successfully");
console.log(`   - 1 user (seed-user)`);
console.log(`   - ${goals.length} goals`);
console.log(`   - ${habits.length} habits`);
console.log(`   - ${todayTasks.length} today's tasks`);
console.log(`   - 1 journal entry`);
console.log(`   - 1 coaching session`);
