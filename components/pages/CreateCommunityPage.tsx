"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { useDarkMode } from "@/context/DarkModeContext";

export default function CreateCommunityPage() {
  const { darkMode } = useDarkMode();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  async function submitForm(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const response = await fetch("/api/communities", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, description }),
    });
    const payload = await response.json();
    setMessage(payload.message || "Community created.");
    setName("");
    setDescription("");
  }

  return (
    <div className={`min-h-screen transition ${darkMode ? "bg-gray-900" : "bg-blue-50"}`}>
      <Header />
      <main className="max-w-3xl mx-auto px-6 py-10">
        <div className="mb-6 flex items-center justify-between">
          <h2 className={`text-3xl font-bold ${darkMode ? "text-yellow-400" : "text-yellow-700"}`}>Create Community</h2>
          <Link href="/" className={`text-sm ${darkMode ? "text-blue-400 hover:text-blue-300" : "text-blue-600 hover:text-blue-800"}`}>Back to Citrora Home</Link>
        </div>
        <p className={`mb-6 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
          Start a new community where members can gather and share around a topic.
        </p>

        <form onSubmit={submitForm} className="space-y-4">
          <div>
            <label className={`block text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"}`}>Community Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className={`mt-1 block w-full rounded-lg border px-3 py-2 focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 transition ${
                darkMode
                  ? "bg-gray-800 border-gray-600 text-white placeholder-gray-400"
                  : "border-gray-300 bg-white"
              }`}
              placeholder="Citrora Chefs"
            />
          </div>

          <div>
            <label className={`block text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"}`}>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className={`mt-1 block w-full rounded-lg border px-3 py-2 focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 transition ${
                darkMode
                  ? "bg-gray-800 border-gray-600 text-white placeholder-gray-400"
                  : "border-gray-300 bg-white"
              }`}
              rows={4}
              placeholder="A community for people who love cooking and citrus recipes"
            />
          </div>

          <button type="submit" className="rounded-lg bg-yellow-500 px-5 py-2.5 text-white hover:bg-yellow-600 transition">
            Create Community
          </button>
        </form>

        {message && <p className={`mt-4 rounded-lg p-3 ${darkMode ? "bg-green-900 text-green-200" : "bg-green-100 text-green-800"}`}>{message}</p>}
      </main>
    </div>
  );
}
