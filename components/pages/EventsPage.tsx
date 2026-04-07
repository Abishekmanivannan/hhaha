"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { useDarkMode } from "@/context/DarkModeContext";

type EventItem = { id: string; title: string; date: string; location: string };

export default function EventsPage() {
  const { darkMode } = useDarkMode();
  const [events, setEvents] = useState<EventItem[]>([]);

  useEffect(() => {
    fetch("/api/events")
      .then((res) => res.json())
      .then((data) => setEvents(data.items || []));
  }, []);

  return (
    <div className={`min-h-screen transition ${darkMode ? "bg-gray-900" : "bg-blue-50"}`}>
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-6 flex items-center justify-between">
          <h2 className={`text-3xl font-bold ${darkMode ? "text-indigo-400" : "text-indigo-700"}`}>Citrora Events</h2>
          <Link href="/" className={`text-sm ${darkMode ? "text-blue-400 hover:text-blue-300" : "text-blue-600 hover:text-blue-800"}`}>Back to Citrora Home</Link>
        </div>

        <div className="grid gap-4">
          {events.length === 0 && <p className={`text-base ${darkMode ? "text-gray-300" : "text-gray-600"}`}>No upcoming events yet.</p>}
          {events.map((event) => (
            <div key={event.id} className={`rounded-xl p-4 shadow-sm transition ${darkMode ? "bg-slate-800" : "bg-white"}`}>
              <h3 className={`${darkMode ? "text-white" : "text-gray-900"} text-xl font-semibold`}>{event.title}</h3>
              <p className={`${darkMode ? "text-gray-300" : "text-gray-600"}`}>{event.date} · {event.location}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
