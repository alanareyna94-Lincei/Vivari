import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { createServerFn } from "@tanstack/react-start";
import { sql } from "~/db";

const getWeekEvents = createServerFn({ method: "GET" }).handler(async () => {
  const db = sql();
  const rows = await db`SELECT id, title, scheduled_date as time, 
    CASE WHEN category = 'meeting' THEN 'meeting' ELSE 'task' END as type 
    FROM tasks WHERE scheduled_date >= date_trunc('week', CURRENT_DATE) 
    AND scheduled_date < date_trunc('week', CURRENT_DATE) + interval '1 week' 
    AND user_id = 'seed-user' ORDER BY scheduled_date`;
  return rows.map((r: any) => ({
    day: new Date(r.time).toLocaleDateString("en", { weekday: "short" }),
    time: new Date(r.time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    title: r.title,
    type: r.type,
  }));
});

export const Route = createFileRoute("/_app/calendar")({
  component: Calendar,
  loader: () => getWeekEvents(),
});

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function Calendar() {
  const events = Route.useLoaderData();

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">Calendar</h1>
          <p className="mt-1 text-gray-600 dark:text-gray-400">Your weekly schedule at a glance.</p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="font-medium text-gray-900 dark:text-gray-100">This Week</span>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {weekDays.map((day) => (
          <div key={day} className="rounded-lg bg-gray-50 p-3 text-center text-xs font-medium text-gray-500 dark:bg-gray-900 dark:text-gray-400">{day}</div>
        ))}
        {weekDays.map((day, i) => {
          const date = new Date();
          const dayOfWeek = date.getDay(); // 0=Sun
          const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
          const dayDate = new Date(date);
          dayDate.setDate(date.getDate() + mondayOffset + i);
          return (
            <div key={i} className="min-h-[120px] rounded-lg border border-gray-200 bg-white p-2 dark:border-gray-800 dark:bg-gray-950">
              <span className="text-xs font-medium text-gray-900 dark:text-gray-100">{dayDate.getDate()}</span>
              <div className="mt-1 space-y-1">
                {events.filter((e: any) => e.day === day).map((event: any, j: number) => (
                  <div key={j} className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${event.type === 'meeting' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300' : 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'}`}>
                    {event.time} {event.title}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}