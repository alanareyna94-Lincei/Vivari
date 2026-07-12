import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { createServerFn } from "@tanstack/react-start";
import { sql } from "~/db";
import { chatWithCoach } from "~/lib/ai";

const getMessages = createServerFn({ method: "GET" }).handler(async () => {
  const db = sql();
  const sessions = await db`SELECT id FROM coaching_sessions WHERE user_id = 'seed-user' ORDER BY created_at DESC LIMIT 1`;
  if (sessions.length === 0) return [];
  const msgs = await db`SELECT role, content FROM coaching_messages WHERE session_id = ${sessions[0].id} ORDER BY created_at ASC`;
  return msgs.map((r: any) => ({ role: r.role, text: r.content }));
});

const sendMessageFn = createServerFn({ method: "POST" }).handler(async (payload: { content: string }) => {
  const db = sql();
  let sessions = await db`SELECT id FROM coaching_sessions WHERE user_id = 'seed-user' ORDER BY created_at DESC LIMIT 1`;
  let sessionId: string;
  if (sessions.length === 0) {
    const res = await db`INSERT INTO coaching_sessions (user_id, title) VALUES ('seed-user', 'Chat') RETURNING id`;
    sessionId = res[0].id;
  } else {
    sessionId = sessions[0].id;
  }
  await db`INSERT INTO coaching_messages (session_id, role, content) VALUES (${sessionId}, 'user', ${payload.content})`;
  await db`UPDATE coaching_sessions SET message_count = message_count + 1, updated_at = now() WHERE id = ${sessionId}`;

  // Real AI response via OpenAI
  const coachMessages = [{ role: "user" as const, content: payload.content }];
  const aiResponse = await chatWithCoach(coachMessages);
  await db`INSERT INTO coaching_messages (session_id, role, content) VALUES (${sessionId}, 'assistant', ${aiResponse})`;
  await db`UPDATE coaching_sessions SET message_count = message_count + 1, updated_at = now() WHERE id = ${sessionId}`;

  return { response: aiResponse };
});

export const Route = createFileRoute("/_app/coach")({
  component: Coach,
  loader: () => getMessages(),
});

const suggestions = [
  "I'm feeling unmotivated today. Any tips?",
  "How can I improve my morning routine?",
  "Help me break down my goal into steps",
  "I'm struggling with work-life balance",
];

function Coach() {
  const [messages, setMessages] = useState<any[]>(Route.useLoaderData());
  const [input, setInput] = useState("");

  const sendMsg = async (text: string) => {
    if (!text.trim()) return;
    setMessages((prev: any) => [...prev, { role: "user", text }]);
    setInput("");
    const result = await sendMessageFn({ content: text });
    setMessages((prev: any) => [...prev, { role: "assistant", text: result.response }]);
  };

  return (
    <div className="flex h-[calc(100vh-10rem)] flex-col rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
      <div className="flex items-center gap-3 border-b border-gray-200 p-5 dark:border-gray-800">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-white text-sm font-bold">V</div>
        <div>
          <h2 className="font-semibold text-gray-900 dark:text-gray-100">Vivari Coach</h2>
          <p className="text-xs text-gray-500">AI-powered coaching &amp; accountability</p>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto space-y-4 p-5">
        {messages.length === 0 && (
          <div className="flex items-start">
            <div className="max-w-[80%] rounded-2xl bg-gray-100 px-4 py-3 text-sm text-gray-900 dark:bg-gray-800 dark:text-gray-100">
              Hi! I'm your Vivari coach. I'm here to help you stay motivated, organized, and on track with your goals. What's on your mind?
            </div>
          </div>
        )}
        {messages.map((msg: any, i: number) => (
          <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${msg.role === "user" ? "bg-emerald-600 text-white" : "bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100"}`}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>
      {messages.length <= 1 && (
        <div className="border-t border-gray-200 p-4 dark:border-gray-800">
          <p className="mb-2 text-xs font-medium text-gray-500">Try asking:</p>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <button key={s} onClick={() => sendMsg(s)}
                className="rounded-full border border-gray-300 px-3 py-1.5 text-xs text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800">
                {s}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="border-t border-gray-200 p-4 dark:border-gray-800">
        <div className="flex gap-2">
          <input type="text" value={input} onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMsg(input)}
            placeholder="Ask your coach anything..."
            className="block flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100 dark:placeholder-gray-500" />
          <button onClick={() => sendMsg(input)} disabled={!input.trim()}
            className="rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500 disabled:opacity-50">Send</button>
        </div>
      </div>
    </div>
  );
}