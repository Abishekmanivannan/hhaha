"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Header from "@/components/Header";
import { useDarkMode } from "@/context/DarkModeContext";

type Group = { id: string; communityId: string; name: string; topic: string };
type ChatMessage = { id: string; user: string; text: string; time: string };

export default function GroupPage() {
  const params = useParams();
  const groupId = params.groupId as string;
  const [group, setGroup] = useState<Group | null>(null);
  const [communityName, setCommunityName] = useState<string>("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const { darkMode } = useDarkMode();

  useEffect(() => {
    fetch(`/api/groups`)
      .then((res) => res.json())
      .then((data) => {
        const found = data.items.find((g: Group) => g.id === groupId);
        setGroup(found || null);
        if (found) {
          fetch(`/api/communities`)
            .then((res) => res.json())
            .then((com) => {
              const comm = com.items.find((c: { id: string; name: string; description: string; groups: string[]; createdBy: string; createdAt: Date }) => c.id === found.communityId);
              setCommunityName(comm?.name || "Unknown Community");
            });
        }
      });

    fetch(`/api/groups/${groupId}/chat`)
      .then((res) => res.json())
      .then((data) => setMessages(data.messages || []));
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
      <div className={`min-h-screen transition ${darkMode ? "bg-gray-900" : "bg-blue-50"}`}>
        <Header />
        <div className="max-w-4xl mx-auto px-6 py-20 text-center">
          <p className="text-gray-500">Loading group or group not found.</p>
          <Link href="/" className="text-blue-600 hover:underline">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition ${darkMode ? "bg-gray-900" : "bg-blue-50"}`}>
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-6">
          <div className={`text-sm ${darkMode ? "text-blue-400" : "text-blue-600"}`}>In {communityName} / {group.name}</div>
          <h1 className={`text-3xl font-bold ${darkMode ? "text-blue-400" : "text-blue-800"}`}>{group.name}</h1>
          <p className={`text-blue-600 ${darkMode ? "text-blue-400" : ""}`}>{group.topic}</p>
          <div className="mt-3 flex gap-3">
            <Link href={`/community/${group.communityId}`} className={`text-sm hover:underline transition ${darkMode ? "text-blue-400 hover:text-blue-300" : "text-blue-600 hover:text-blue-800"}`}>Community page</Link>
            <Link href="/inbox" className={`text-sm hover:underline transition ${darkMode ? "text-blue-400 hover:text-blue-300" : "text-blue-600 hover:text-blue-800"}`}>Inbox</Link>
          </div>
        </div>

        <div className={`rounded-xl border p-4 ${darkMode ? "border-gray-600 bg-gray-800" : "border-blue-200 bg-white"}`}>
          <div className="h-[60vh] overflow-y-auto pr-2 mb-4 space-y-3">
            {messages.length === 0 && <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-500"}`}>No messages yet. Start the conversation anonymously.</p>}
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
