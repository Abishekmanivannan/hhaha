"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { communities as defaultCommunities } from "@/app/lib/data";

type Community = { id: string; name: string; description: string };

export default function JoinCommunityPage() {
  const [communities, setCommunities] = useState<Community[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/browse/communities")
      .then((res) => res.json())
      .then((data) => {
        const items = data.items || [];
        if (items.length === 0) {
          setCommunities(defaultCommunities.map((comm) => ({ id: comm.id, name: comm.name, description: comm.description })));
        } else {
          setCommunities(items);
        }
      })
      .catch((error) => {
        console.error("Failed to fetch communities:", error);
        setCommunities(defaultCommunities.map((comm) => ({ id: comm.id, name: comm.name, description: comm.description })));
      });
  }, []);

  async function join(id: string) {
    const response = await fetch(`/api/communities/join`, {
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
          <h2 className="text-3xl font-bold text-blue-700">Join Community</h2>
          <Link href="/" className="text-sm text-blue-600 hover:text-blue-800">Back to Citrora Home</Link>
        </div>
        <p className="mb-6 text-gray-700">
          Pick a community to join and connect with members.
        </p>

        {communities.length === 0 ? (
          <p className="text-base text-gray-600">No communities are available yet.</p>
        ) : (
          <div className="grid gap-4">
            {communities.map((comm) => (
              <div key={comm.id} className="rounded-xl p-4 shadow-sm transition bg-white">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-gray-900 text-xl font-semibold">{comm.name}</h3>
                    <p className="text-gray-600">{comm.description}</p>
                    <div className="mt-2 space-x-2">
                      <button
                        onClick={() => join(comm.id)}
                        className="rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 transition"
                      >
                        Join
                      </button>
                      <Link href={`/community/${comm.id}`} className="rounded-lg border border-blue-300 px-4 py-2 text-blue-600 hover:bg-blue-50 transition">
                        View Groups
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
