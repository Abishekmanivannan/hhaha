"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { useDarkMode } from "@/context/DarkModeContext";

export default function CreateGroupPage() {
  const { darkMode } = useDarkMode();
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");

  async function submitForm(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const response = await fetch("/api/groups", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, topic }),
    });
    const payload = await response.json();
    setMessage(payload.message || "Group created.");
    setName("");
    setTopic("");
  }

  return (
    <div className={`min-h-screen transition ${darkMode ? "bg-gray-900" : "bg-blue-50"}`}>
      <Header />
      <main className="max-w-3xl mx-auto px-6 py-10">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-green-700">Create Group</h2>
          <Link href="/" className="text-sm text-blue-600 hover:text-blue-800">Back to Citrora Home</Link>
        </div>

        <form onSubmit={submitForm} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Group Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
              placeholder="Citrora Weekend Walkers"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Topic</label>
            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              required
              className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
              placeholder="Hiking and meetups"
            />
          </div>

          <button type="submit" className="rounded-lg bg-green-500 px-5 py-2.5 text-white hover:bg-green-600 transition">
            Create Group
          </button>
        </form>

        {message && <p className="mt-4 rounded-lg bg-green-100 p-3 text-green-800">{message}</p>}
      </main>
    </div>
  );
}
