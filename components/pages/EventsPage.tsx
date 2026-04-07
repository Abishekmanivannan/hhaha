"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { events as defaultEvents } from "@/app/lib/data";

type EventItem = { id: string; title: string; date: string; location: string };

export default function EventsPage() {
  const [events, setEvents] = useState<EventItem[]>([]);

  useEffect(() => {
    fetch("/api/events")
      .then((res) => res.json())
      .then((data) => {
        const items = data.items || [];
        if (items.length === 0) {
          setEvents(defaultEvents.map((event) => ({ id: event.id, title: event.title, date: event.date, location: event.location })));
        } else {
          setEvents(items);
        }
      })
      .catch((error) => {
        console.error("Failed to fetch events:", error);
        setEvents(defaultEvents.map((event) => ({ id: event.id, title: event.title, date: event.date, location: event.location })));
      });
  }, []);

  return (
    <div className="min-h-screen transition bg-blue-50">
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-indigo-700">Citrora Events</h2>
          <Link href="/" className="text-sm text-blue-600 hover:text-blue-800">Back to Citrora Home</Link>
        </div>

        <div className="grid gap-4">
          {events.length === 0 && <p className="text-base text-gray-600">No upcoming events yet.</p>}
          {events.map((event) => (
            <div key={event.id} className="rounded-xl p-4 shadow-sm transition bg-white">
              <h3 className="text-gray-900 text-xl font-semibold">{event.title}</h3>
              <p className="text-gray-600">{event.date} · {event.location}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
