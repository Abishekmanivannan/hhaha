"use client";

import { useState, useEffect } from "react";
import { groups as defaultGroups, groupChats as defaultGroupChats } from "@/app/lib/data";

type Message = {
  id: string;
  userId: string;
  userName: string;
  text: string;
  time: string;
  timestamp: Date;
  groupId: string;
  groupName: string;
};

export default function Inbox() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Message | null>(null);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    const fallbackMessages = Object.entries(defaultGroupChats).flatMap(([groupId, chats]) =>
      chats.map((msg) => ({
        id: msg.id,
        userId: msg.userId,
        userName: msg.userName,
        text: msg.text,
        time: msg.time,
        timestamp: msg.timestamp,
        groupId,
        groupName: defaultGroups.find((group) => group.id === groupId)?.name || 'Unknown Group',
      }))
    );

    try {
      const response = await fetch('/api/inbox');
      if (response.ok) {
        const data = await response.json();
        const messages = data.messages || fallbackMessages;
        setMessages(messages);
        if (messages.length > 0) {
          setSelected(messages[0]);
        }
        return;
      }
    } catch (error) {
      console.error('Failed to fetch messages:', error);
    } finally {
      setLoading(false);
    }

    setMessages(fallbackMessages);
    if (fallbackMessages.length > 0) {
      setSelected(fallbackMessages[0]);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-gray-900">
        Loading messages...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left - folders */}
          <aside className="col-span-1 rounded-lg p-4 bg-gray-50">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">📬</div>
              <h3 className="text-lg font-semibold">Inbox</h3>
            </div>
            <nav className="space-y-2 text-sm">
              <button className="w-full text-left px-3 py-2 rounded flex items-center gap-2 text-gray-900 hover:bg-gray-100">
                <span className="inline-block w-2 h-2 bg-blue-600 rounded-full" />
                All Messages ({messages.length})
              </button>
            </nav>
          </aside>

          {/* Middle - list */}
          <section className="lg:col-span-2 border rounded-lg shadow-sm overflow-hidden bg-white border-gray-200">
            <div className="px-4 py-3 border-b flex items-center justify-between border-gray-200">
              <h4 className="text-lg font-semibold text-gray-900">Recent Messages</h4>
              <button
                onClick={fetchMessages}
                className="text-sm hover:underline text-blue-600"
              >
                Refresh
              </button>
            </div>

            <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
              {messages.map((message) => (
                <div
                  key={message.id}
                  onClick={() => setSelected(message)}
                  className={`p-4 cursor-pointer hover:bg-gray-50 ${
                    selected?.id === message.id ? "bg-blue-50" : ""
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold text-sm">
                      {message.userName.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm text-gray-900">
                          {message.userName}
                        </span>
                        <span className="text-xs text-gray-500">
                          in {message.groupName}
                        </span>
                        <span className="text-xs text-gray-500">
                          {message.time}
                        </span>
                      </div>
                      <p className="text-sm line-clamp-2 text-gray-700">
                        {message.text}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Right - details */}
          <aside className="col-span-1 rounded-lg p-4 bg-gray-50">
            {selected ? (
              <div>
                <h4 className="text-lg font-semibold mb-4 text-gray-900">
                  Message Details
                </h4>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-gray-600">From</label>
                    <p className="text-gray-900">
                      {selected.userName}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Group</label>
                    <p className="text-gray-900">
                      {selected.groupName}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Time</label>
                    <p className="text-gray-900">
                      {selected.time}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Message</label>
                    <p className="mt-2 p-3 rounded border bg-white border-gray-200 text-gray-900">
                      {selected.text}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-600">
                Select a message to view details
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
