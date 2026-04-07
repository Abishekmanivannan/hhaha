"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Header from "@/components/Header";
import { useDarkMode } from "@/context/DarkModeContext";

type Community = { id: string; name: string; description: string; groups: string[] };
type Group = { id: string; communityId: string; name: string; topic: string };

export default function CommunityPage() {
  const params = useParams();
  const communityId = params.communityId as string;
  const [community, setCommunity] = useState<Community | null>(null);
  const [groups, setGroups] = useState<Group[]>([]);
  const { darkMode } = useDarkMode();

  useEffect(() => {
    fetch(`/api/communities`)
      .then((res) => res.json())
      .then((data) => {
        const found = data.items.find((c: Community) => c.id === communityId);
        setCommunity(found || null);
      });

    fetch(`/api/groups?communityId=${communityId}`)
      .then((res) => res.json())
      .then((data) => setGroups(data.items || []));
  }, [communityId]);

  if (!community) {
    return (
      <div className={`min-h-screen transition ${darkMode ? "bg-gray-900" : "bg-blue-50"}`}>
        <Header />
        <div className="max-w-4xl mx-auto px-6 py-20 text-center">
          <p className="text-gray-500">Loading community or community not found.</p>
          <Link href="/" className="text-blue-600 hover:underline">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition ${darkMode ? "bg-gray-900" : "bg-blue-50"}`}>
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-4">
          <h1 className={`text-3xl font-bold ${darkMode ? "text-blue-400" : "text-blue-800"}`}>{community.name}</h1>
          <p className={`text-blue-600 ${darkMode ? "text-blue-400" : ""}`}>{community.description}</p>
          <p className={`text-sm text-blue-500 mt-1 ${darkMode ? "text-blue-400" : ""}`}>{groups.length} groups in this community</p>
        </div>

        <div className="grid gap-4">
          {groups.map((g) => (
            <Link key={g.id} href={`/group/${g.id}`} className={`rounded-lg border p-5 hover:shadow-md transition ${darkMode ? "border-gray-600 bg-gray-800 hover:bg-gray-700" : "border-blue-200 bg-white"}`}>
              <h2 className={`text-xl font-semibold ${darkMode ? "text-blue-400" : "text-blue-700"}`}>{g.name}</h2>
              <p className={`text-sm ${darkMode ? "text-blue-400" : "text-blue-500"}`}>{g.topic}</p>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex gap-3">
          <Link href="/" className="text-sm text-blue-600 hover:underline">Home</Link>
          <Link href="/inbox" className="text-sm text-blue-600 hover:underline">Inbox</Link>
        </div>
      </main>
    </div>
  );
}
