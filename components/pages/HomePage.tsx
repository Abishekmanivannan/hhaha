"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";

type Community = { id: string; name: string; description: string };
type Group = { id: string; communityId: string; name: string; topic: string };

export default function HomePage() {
  const [communities, setCommunities] = useState<Community[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [events, setEvents] = useState(0);

  useEffect(() => {
    fetch("/api/communities")
      .then((res) => res.json())
      .then((data) => setCommunities(data.items || []));

    fetch("/api/groups")
      .then((res) => res.json())
      .then((data) => setGroups(data.items || []));

    fetch("/api/events")
      .then((res) => res.json())
      .then((data) => setEvents(data.items?.length ?? 0));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-blue-700">Welcome to Citrora</h1>
          <p className="mt-2 text-sm text-blue-500">Your community hub built with full backend connectivity.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className="rounded-xl border border-blue-200 bg-blue-100 p-6">
            <h2 className="text-xl font-bold text-blue-700">Communities</h2>
            <p className="text-5xl font-semibold text-blue-800">{communities.length}</p>
            <Link href="/join-community" className="text-sm text-blue-600 hover:underline">Browse communities</Link>
          </div>

          <div className="rounded-xl border border-blue-200 bg-blue-100 p-6">
            <h2 className="text-xl font-bold text-blue-700">Groups</h2>
            <p className="text-5xl font-semibold text-blue-800">{groups.length}</p>
            <Link href="/join-group" className="text-sm text-blue-600 hover:underline">Browse groups</Link>
          </div>

          <div className="rounded-xl border border-blue-200 bg-blue-100 p-6">
            <h2 className="text-xl font-bold text-blue-700">Events</h2>
            <p className="text-5xl font-semibold text-blue-800">{events}</p>
            <Link href="/events" className="text-sm text-blue-600 hover:underline">View events</Link>
          </div>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold text-blue-700 mb-4">Joined Communities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {communities.map((comm) => (
              <Link key={comm.id} href={`/community/${comm.id}`} className="block rounded-lg border border-blue-200 bg-white p-4 hover:shadow-md">
                <h3 className="text-lg font-semibold text-blue-700">{comm.name}</h3>
                <p className="text-sm text-blue-500">{comm.description}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold text-blue-700 mb-4">Joined Groups</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {groups.map((group) => (
              <Link key={group.id} href={`/group/${group.id}`} className="block rounded-lg border border-blue-200 bg-white p-4 hover:shadow-md">
                <h3 className="text-lg font-semibold text-blue-700">{group.name}</h3>
                <p className="text-sm text-blue-500">{group.topic}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link href="/join-community" className="block rounded-lg border border-blue-200 bg-white p-6 text-center hover:shadow-md">
            <h3 className="text-lg font-semibold text-blue-700">Join a Community</h3>
            <p className="mt-2 text-sm text-blue-500">Explore and join in.</p>
          </Link>

          <Link href="/join-group" className="block rounded-lg border border-blue-200 bg-white p-6 text-center hover:shadow-md">
            <h3 className="text-lg font-semibold text-blue-700">Join a Group</h3>
            <p className="mt-2 text-sm text-blue-500">Find a group for you.</p>
          </Link>

          <Link href="/create-community" className="block rounded-lg border border-blue-200 bg-white p-6 text-center hover:shadow-md">
            <h3 className="text-lg font-semibold text-blue-700">Create Community</h3>
            <p className="mt-2 text-sm text-blue-500">Start your own community.</p>
          </Link>

          <Link href="/create-group" className="block rounded-lg border border-blue-200 bg-white p-6 text-center hover:shadow-md">
            <h3 className="text-lg font-semibold text-blue-700">Create Group</h3>
            <p className="mt-2 text-sm text-blue-500">Launch a new group.</p>
          </Link>
        </div>
      </main>
    </div>
  );
}

