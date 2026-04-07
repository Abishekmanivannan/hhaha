"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { groups as defaultGroups } from "@/app/lib/data";

type Group = { id: string; name: string; topic: string };

export default function JoinGroupPage() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/browse/groups")
      .then((res) => res.json())
      .then((data) => {
        const items = data.items || [];
        if (items.length === 0) {
          setGroups(defaultGroups.map((group) => ({ id: group.id, name: group.name, topic: group.topic })));
        } else {
          setGroups(items);
        }
      })
      .catch((error) => {
        console.error("Failed to fetch groups:", error);
        setGroups(defaultGroups.map((group) => ({ id: group.id, name: group.name, topic: group.topic })));
      });
  }, []);

  async function join(id: string) {
    const response = await fetch(`/api/groups/join`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    const payload = await response.json();
    setMessage(payload.message || "Joined!");
  }

  return (
    <div className="min-h-screen transition bg-blue-50">
      <Header />
      <main className="max-w-5xl mx-auto px-6 py-10">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-teal-700">Join Group</h2>
          <Link href="/" className="text-sm text-blue-600 hover:text-blue-800">Back to Citrora Home</Link>
        </div>

        {groups.length === 0 ? (
          <p className="text-base text-gray-600">No groups are available yet.</p>
        ) : (
          <div className="grid gap-4">
            {groups.map((group) => (
              <div key={group.id} className="rounded-xl p-4 shadow-sm transition bg-white">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-gray-900 text-xl font-semibold">{group.name}</h3>
                    <p className="text-gray-600">Topic: {group.topic}</p>
                    <div className="mt-2 flex gap-2">
                      <button
                        onClick={() => join(group.id)}
                        className="rounded-lg bg-teal-500 px-4 py-2 text-white hover:bg-teal-600 transition"
                      >
                        Join
                      </button>
                      <Link href={`/group/${group.id}`} className="rounded-lg border border-blue-300 px-4 py-2 text-blue-600 hover:bg-blue-50 transition">
                        Open Chat
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {message && <p className="mt-4 rounded-lg bg-green-100 p-3 text-green-800">{message}</p>}
      </main>
    </div>
  );
}
