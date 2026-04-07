"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { useDarkMode } from "@/context/DarkModeContext";
import { useUser } from "@clerk/nextjs";

type Community = { id: string; name: string; description: string };
type Group = { id: string; communityId: string; name: string; topic: string };

export default function HomePage() {
  const { darkMode } = useDarkMode();
  const { user, isLoaded } = useUser();
  const [communities, setCommunities] = useState<Community[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [events, setEvents] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    setRefreshing(true);
    try {
      const [commRes, groupRes, eventRes] = await Promise.all([
        fetch("/api/communities"),
        fetch("/api/groups"),
        fetch("/api/events")
      ]);

      if (commRes.ok) {
        const commData = await commRes.json();
        setCommunities(commData.items || []);
      }

      if (groupRes.ok) {
        const groupData = await groupRes.json();
        setGroups(groupData.items || []);
      }

      if (eventRes.ok) {
        const eventData = await eventRes.json();
        setEvents(eventData.items?.length ?? 0);
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setRefreshing(false);
    }
  };

  if (!isLoaded) {
    return (
      <div className={`min-h-screen transition ${darkMode ? "bg-gray-900" : "bg-gradient-to-b from-blue-50 to-white"}`}>
        <Header />
        <main className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center">
            <p className={`${darkMode ? "text-gray-300" : "text-gray-700"}`}>Loading...</p>
          </div>
        </main>
      </div>
    );
  }

  if (!user) {
    return (
      <div className={`min-h-screen transition ${darkMode ? "bg-gray-900" : "bg-gradient-to-b from-blue-50 to-white"}`}>
        <Header />
        <main className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center">
            <h1 className={`text-4xl font-bold mb-4 ${darkMode ? "text-blue-400" : "text-blue-700"}`}>Welcome to Citrora</h1>
            <p className={`mb-8 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>Your community hub built with full backend connectivity.</p>
            <Link href="/auth" className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700 transition">
              Sign In to Get Started
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition ${darkMode ? "bg-gray-900" : "bg-gradient-to-b from-blue-50 to-white"}`}>
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-10 text-center">
          <h1 className={`text-4xl font-bold ${darkMode ? "text-blue-400" : "text-blue-700"}`}>Welcome to Citrora</h1>
          <p className={`mt-2 text-sm ${darkMode ? "text-blue-400" : "text-blue-500"}`}>Your community hub built with full backend connectivity.</p>
          <button
            onClick={fetchData}
            disabled={refreshing}
            className={`mt-4 px-4 py-2 rounded-lg text-sm transition ${darkMode ? "bg-gray-700 text-gray-300 hover:bg-gray-600" : "bg-gray-200 text-gray-700 hover:bg-gray-300"} ${refreshing ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {refreshing ? "Refreshing..." : "Refresh Data"}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className={`rounded-xl border p-6 ${darkMode ? "border-gray-600 bg-gray-800" : "border-blue-200 bg-blue-100"}`}>
            <h2 className={`text-xl font-bold ${darkMode ? "text-blue-400" : "text-blue-700"}`}>Communities</h2>
            <p className={`text-5xl font-semibold ${darkMode ? "text-blue-300" : "text-blue-800"}`}>{communities.length}</p>
            <Link href="/join-community" className={`text-sm hover:underline transition ${darkMode ? "text-blue-400 hover:text-blue-300" : "text-blue-600 hover:text-blue-800"}`}>Browse communities</Link>
          </div>

          <div className={`rounded-xl border p-6 ${darkMode ? "border-gray-600 bg-gray-800" : "border-blue-200 bg-blue-100"}`}>
            <h2 className={`text-xl font-bold ${darkMode ? "text-blue-400" : "text-blue-700"}`}>Groups</h2>
            <p className={`text-5xl font-semibold ${darkMode ? "text-blue-300" : "text-blue-800"}`}>{groups.length}</p>
            <Link href="/join-group" className={`text-sm hover:underline transition ${darkMode ? "text-blue-400 hover:text-blue-300" : "text-blue-600 hover:text-blue-800"}`}>Browse groups</Link>
          </div>

          <div className={`rounded-xl border p-6 ${darkMode ? "border-gray-600 bg-gray-800" : "border-blue-200 bg-blue-100"}`}>
            <h2 className={`text-xl font-bold ${darkMode ? "text-blue-400" : "text-blue-700"}`}>Events</h2>
            <p className={`text-5xl font-semibold ${darkMode ? "text-blue-300" : "text-blue-800"}`}>{events}</p>
            <Link href="/events" className={`text-sm hover:underline transition ${darkMode ? "text-blue-400 hover:text-blue-300" : "text-blue-600 hover:text-blue-800"}`}>View events</Link>
          </div>
        </div>

        <div className="mb-10">
          <h2 className={`text-2xl font-bold mb-4 ${darkMode ? "text-blue-400" : "text-blue-700"}`}>Joined Communities</h2>
          {communities.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {communities.map((comm) => (
                <Link key={comm.id} href={`/community/${comm.id}`} className={`block rounded-lg border p-4 hover:shadow-md transition ${darkMode ? "border-gray-600 bg-gray-800 hover:bg-gray-700" : "border-blue-200 bg-white"}`}>
                  <h3 className={`text-lg font-semibold ${darkMode ? "text-blue-400" : "text-blue-700"}`}>{comm.name}</h3>
                  <p className={`text-sm ${darkMode ? "text-blue-400" : "text-blue-500"}`}>{comm.description}</p>
                </Link>
              ))}
            </div>
          ) : (
            <p className={`text-center py-8 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>You haven&apos;t joined any communities yet. <Link href="/join-community" className={`hover:underline ${darkMode ? "text-blue-400" : "text-blue-600"}`}>Browse communities</Link> to get started!</p>
          )}
        </div>

        <div className="mb-10">
          <h2 className={`text-2xl font-bold mb-4 ${darkMode ? "text-blue-400" : "text-blue-700"}`}>Joined Groups</h2>
          {groups.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {groups.map((group) => (
                <Link key={group.id} href={`/group/${group.id}`} className={`block rounded-lg border p-4 hover:shadow-md transition ${darkMode ? "border-gray-600 bg-gray-800 hover:bg-gray-700" : "border-blue-200 bg-white"}`}>
                  <h3 className={`text-lg font-semibold ${darkMode ? "text-blue-400" : "text-blue-700"}`}>{group.name}</h3>
                  <p className={`text-sm ${darkMode ? "text-blue-400" : "text-blue-500"}`}>{group.topic}</p>
                </Link>
              ))}
            </div>
          ) : (
            <p className={`text-center py-8 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>You haven&apos;t joined any groups yet. <Link href="/join-group" className={`hover:underline ${darkMode ? "text-blue-400" : "text-blue-600"}`}>Browse groups</Link> to get started!</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link href="/join-community" className={`block rounded-lg border p-6 text-center hover:shadow-md transition ${darkMode ? "border-gray-600 bg-gray-800 hover:bg-gray-700" : "border-blue-200 bg-white"}`}>
            <h3 className={`text-lg font-semibold ${darkMode ? "text-blue-400" : "text-blue-700"}`}>Join a Community</h3>
            <p className={`mt-2 text-sm ${darkMode ? "text-blue-400" : "text-blue-500"}`}>Explore and join in.</p>
          </Link>

          <Link href="/join-group" className={`block rounded-lg border p-6 text-center hover:shadow-md transition ${darkMode ? "border-gray-600 bg-gray-800 hover:bg-gray-700" : "border-blue-200 bg-white"}`}>
            <h3 className={`text-lg font-semibold ${darkMode ? "text-blue-400" : "text-blue-700"}`}>Join a Group</h3>
            <p className={`mt-2 text-sm ${darkMode ? "text-blue-400" : "text-blue-500"}`}>Find a group for you.</p>
          </Link>

          <Link href="/create-community" className={`block rounded-lg border p-6 text-center hover:shadow-md transition ${darkMode ? "border-gray-600 bg-gray-800 hover:bg-gray-700" : "border-blue-200 bg-white"}`}>
            <h3 className={`text-lg font-semibold ${darkMode ? "text-blue-400" : "text-blue-700"}`}>Create Community</h3>
            <p className={`mt-2 text-sm ${darkMode ? "text-blue-400" : "text-blue-500"}`}>Start your own community.</p>
          </Link>

          <Link href="/create-group" className={`block rounded-lg border p-6 text-center hover:shadow-md transition ${darkMode ? "border-gray-600 bg-gray-800 hover:bg-gray-700" : "border-blue-200 bg-white"}`}>
            <h3 className={`text-lg font-semibold ${darkMode ? "text-blue-400" : "text-blue-700"}`}>Create Group</h3>
            <p className={`mt-2 text-sm ${darkMode ? "text-blue-400" : "text-blue-500"}`}>Launch a new group.</p>
          </Link>
        </div>
      </main>
    </div>
  );
}

