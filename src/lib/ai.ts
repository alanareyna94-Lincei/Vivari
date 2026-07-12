import OpenAI from "openai";

function getClient() {
  const key = process.env.OPENAI_API_KEY;
  if (!key || key.startsWith("https://")) {
    return null;
  }
  return new OpenAI({ apiKey: key });
}

const SYSTEM_PROMPTS = {
  planner: `You are Vivari's AI Planning Assistant. You help users plan their days and weeks.
Given a user's description of what they need to accomplish, generate a structured schedule.
Respond with a JSON array of { time: string, task: string } items.
Keep tasks realistic and well-spaced. Include breaks. Be specific and practical.`,

  coach: `You are Vivari's AI Coach — warm, motivating, and practical.
You help users stay accountable, overcome obstacles, and make progress on their goals.
Keep responses concise (2-4 sentences), encouraging, and action-oriented.
Ask follow-up questions to keep the conversation moving.`,

  journal: `You are Vivari's journaling assistant. Given a journal entry, analyze it and respond with a JSON object containing:
{
  "sentiment": "positive" | "negative" | "neutral",
  "sentimentScore": 0.0-1.0,
  "insight": "A brief, thoughtful observation about the entry",
  "suggestedPrompt": "A follow-up question or prompt for the user"
}`,

  goals: `You are Vivari's goal planning assistant. Given a goal description, break it down into actionable steps.
Respond with a JSON array of step descriptions. Each step should be concrete, measurable, and achievable.`,
};

export async function generatePlan(userInput: string): Promise<{ time: string; task: string }[]> {
  const client = getClient();
  if (!client) {
    // Mock response when no API key
    return [
      { time: "08:00", task: "Morning routine & review goals" },
      { time: "09:00", task: "Deep work session: priority project" },
      { time: "11:00", task: "Check emails & messages" },
      { time: "12:00", task: "Lunch break & walk" },
      { time: "13:30", task: "Meetings & collaboration" },
      { time: "15:00", task: "Creative / learning time" },
      { time: "16:30", task: "Wrap up & plan tomorrow" },
      { time: "18:00", task: "Evening reflection & journal" },
    ];
  }

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: SYSTEM_PROMPTS.planner },
      { role: "user", content: userInput },
    ],
    response_format: { type: "json_object" },
  });

  const text = completion.choices[0]?.message?.content || "{}";
  try {
    const parsed = JSON.parse(text);
    return parsed.schedule || parsed.items || parsed;
  } catch {
    return [];
  }
}

export async function chatWithCoach(messages: { role: string; content: string }[]): Promise<string> {
  const client = getClient();
  if (!client) {
    // Mock responses
    const mockResponses = [
      "That's a great goal! Let's break it down into weekly milestones. What's the first step you can take today?",
      "I hear you — staying motivated is tough. Remember why you started. What's one small win you can aim for today?",
      "Progress isn't always linear, and that's okay. Let's focus on what you can control right now.",
      "Great question! The key is consistency over intensity. Start with 5 minutes and build from there.",
    ];
    return mockResponses[Math.floor(Math.random() * mockResponses.length)];
  }

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: SYSTEM_PROMPTS.coach },
      ...messages.map((m) => ({ role: m.role as "user" | "assistant", content: m.content })),
    ],
  });

  return completion.choices[0]?.message?.content || "I'm here to help! What's on your mind?";
}

export async function analyzeJournalEntry(
  content: string,
): Promise<{ sentiment: string; sentimentScore: number; insight: string; suggestedPrompt: string }> {
  const client = getClient();
  if (!client) {
    return {
      sentiment: "neutral",
      sentimentScore: 0.5,
      insight: "Thanks for sharing your thoughts. Journaling regularly helps build self-awareness.",
      suggestedPrompt: "What's one thing you're grateful for today?",
    };
  }

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: SYSTEM_PROMPTS.journal },
      { role: "user", content },
    ],
    response_format: { type: "json_object" },
  });

  const text = completion.choices[0]?.message?.content || "{}";
  try {
    return JSON.parse(text);
  } catch {
    return { sentiment: "neutral", sentimentScore: 0.5, insight: "", suggestedPrompt: "" };
  }
}

export async function breakDownGoal(goal: string): Promise<string[]> {
  const client = getClient();
  if (!client) {
    return [
      "Research and define what success looks like",
      "Create a timeline with milestones",
      "Identify resources and skills needed",
      "Take the first actionable step today",
      "Review and adjust progress weekly",
    ];
  }

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: SYSTEM_PROMPTS.goals },
      { role: "user", content: goal },
    ],
    response_format: { type: "json_object" },
  });

  const text = completion.choices[0]?.message?.content || "{}";
  try {
    const parsed = JSON.parse(text);
    return parsed.steps || parsed;
  } catch {
    return [];
  }
}