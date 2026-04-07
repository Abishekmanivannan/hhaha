"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Header from "@/components/Header";
import { groups as defaultGroups, groupChats as defaultGroupChats } from "@/app/lib/data";

type Group = { id: string; communityId: string; name: string; topic: string };
type ChatMessage = { id: string; user: string; text: string; time: string };

export default function GroupPage() {
  const params = useParams();
  const groupId = params.groupId as string;
  const [group, setGroup] = useState<Group | null>(null);
  const [communityName, setCommunityName] = useState<string>("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState("");

  useEffect(() => {
    fetch(`/api/groups`)
      .then((res) => res.json())
      .then((data) => {
        let found = data.items.find((g: any) => g.id === groupId);
        if (!found) {
          found = defaultGroups.find((group) => group.id === groupId);
        }
        const normalized = found ? { ...found, communityId: found.communityId ?? found.community_id } : null;
        setGroup(normalized);
        if (normalized?.communityId) {
          fetch(`/api/communities`)
            .then((res) => res.json())
            .then((com) => {
              const comm = com.items?.find((c: { id: string; name: string }) => c.id === normalized.communityId);
              setCommunityName(comm?.name || "Unknown Community");
            })
            .catch(() => setCommunityName("Unknown Community"));
        }
      })
      .catch(() => {
        const fallbackGroup = defaultGroups.find((group) => group.id === groupId) ?? null;
        if (fallbackGroup) {
          setGroup(fallbackGroup);
          const comm = defaultGroups.find((g) => g.id === fallbackGroup.communityId);
          setCommunityName(comm?.name || "Unknown Community");
        }
      });

    const fallbackChat = defaultGroupChats[groupId]?.map((msg) => ({ id: msg.id, user: msg.userName, text: msg.text, time: msg.time })) || [];
    fetch(`/api/groups/${groupId}/chat`)
      .then((res) => res.json())
      .then((data) => setMessages(data.messages && data.messages.length > 0 ? data.messages : fallbackChat))
      .catch((error) => {
        console.error("Failed to fetch group chat:", error);
        setMessages(fallbackChat);
      });
  }, [groupId]);

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newMessage.trim()) return;
    const resp = await fetch(`/api/groups/${groupId}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: newMessage }),
    });
    const data = await resp.json();
    if (data.item) {
      setMessages((prev) => [...prev, data.item]);
      setNewMessage("");
    }
  };

  if (!group) {
    return (
      <div className="min-h-screen transition bg-blue-50">
        <Header />
        <div className="max-w-4xl mx-auto px-6 py-20 text-center">
          <p className="text-gray-500">Loading group or group not found.</p>
          <Link href="/" className="text-blue-600 hover:underline">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen transition bg-blue-50">
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-6">
          <div className="text-sm text-blue-600">In {communityName} / {group.name}</div>
          <h1 className="text-3xl font-bold text-blue-800">{group.name}</h1>
          <p className="text-blue-600">{group.topic}</p>
          <div className="mt-3 flex gap-3">
            <Link href={`/community/${group.communityId}`} className="text-sm hover:underline transition text-blue-600 hover:text-blue-800">Community page</Link>
            <Link href="/inbox" className="text-sm hover:underline transition text-blue-600 hover:text-blue-800">Inbox</Link>
          </div>
        </div>

        <div className="rounded-xl border p-4 border-blue-200 bg-white">
          <div className="h-[60vh] overflow-y-auto pr-2 mb-4 space-y-3">
            {messages.length === 0 && <p className="text-sm text-gray-500">No messages yet. Start the conversation anonymously.</p>}
            {messages.map((msg) => (
              <div key={msg.id} className="rounded-lg px-3 py-2 bg-blue-50">
                <strong className="text-xs text-blue-700">Anonymous</strong>
                <p className="text-sm text-blue-900">{msg.text}</p>
                <div className="text-xs text-blue-400">{msg.time}</div>
              </div>
            ))}
          </div>

          <form onSubmit={send} className="flex gap-2">
            <input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Send anonymous message..."
              className="flex-1 rounded-lg border border-blue-200 px-3 py-2"
            />
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg">Send</button>
          </form>
        </div>
      </main>
    </div>
  );
}
