"use client";

import { useState, useEffect } from "react";

interface InboxProps {
  darkMode?: boolean;
}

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

export default function Inbox({ darkMode = false }: InboxProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Message | null>(null);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const response = await fetch('/api/inbox');
      if (response.ok) {
        const data = await response.json();
        setMessages(data.messages || []);
        if (data.messages && data.messages.length > 0) {
          setSelected(data.messages[0]);
        }
      }
    } catch (error) {
      console.error('Failed to fetch messages:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center transition ${
        darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
      }`}>
        Loading messages...
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition ${
      darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left - folders */}
          <aside className={`col-span-1 rounded-lg p-4 transition ${
            darkMode ? "bg-gray-800" : "bg-gray-50"
          }`}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">📬</div>
              <h3 className="text-lg font-semibold">Inbox</h3>
            </div>
            <nav className="space-y-2 text-sm">
              <button className={`w-full text-left px-3 py-2 rounded flex items-center gap-2 transition ${
                darkMode
                  ? "text-gray-300 hover:bg-gray-700"
                  : "text-gray-900 hover:bg-gray-100"
              }`}>
                <span className="inline-block w-2 h-2 bg-blue-600 rounded-full" />
                All Messages ({messages.length})
              </button>
            </nav>
          </aside>

          {/* Middle - list */}
          <section className={`lg:col-span-2 border rounded-lg shadow-sm overflow-hidden transition ${
            darkMode
              ? "bg-gray-800 border-gray-700"
              : "bg-white border-gray-200"
          }`}>
            <div className={`px-4 py-3 border-b flex items-center justify-between transition ${
              darkMode ? "border-gray-700" : "border-gray-200"
            }`}>
              <h4 className={`text-lg font-semibold transition ${
                darkMode ? "text-white" : "text-gray-900"
              }`}>Recent Messages</h4>
              <button
                onClick={fetchMessages}
                className={`text-sm hover:underline transition ${
                  darkMode ? "text-blue-400" : "text-blue-600"
                }`}
              >
                Refresh
              </button>
            </div>

            <div className={`divide-y transition ${
              darkMode ? "divide-gray-700" : "divide-gray-200"
            } max-h-96 overflow-y-auto`}>
              {messages.map((message) => (
                <div
                  key={message.id}
                  onClick={() => setSelected(message)}
                  className={`p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition ${
                    selected?.id === message.id ? (darkMode ? "bg-gray-700" : "bg-blue-50") : ""
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold text-sm">
                      {message.userName.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`font-medium text-sm transition ${
                          darkMode ? "text-white" : "text-gray-900"
                        }`}>
                          {message.userName}
                        </span>
                        <span className={`text-xs transition ${
                          darkMode ? "text-gray-400" : "text-gray-500"
                        }`}>
                          in {message.groupName}
                        </span>
                        <span className={`text-xs transition ${
                          darkMode ? "text-gray-400" : "text-gray-500"
                        }`}>
                          {message.time}
                        </span>
                      </div>
                      <p className={`text-sm line-clamp-2 transition ${
                        darkMode ? "text-gray-300" : "text-gray-700"
                      }`}>
                        {message.text}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Right - details */}
          <aside className={`col-span-1 rounded-lg p-4 transition ${
            darkMode ? "bg-gray-800" : "bg-gray-50"
          }`}>
            {selected ? (
              <div>
                <h4 className={`text-lg font-semibold mb-4 transition ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}>
                  Message Details
                </h4>
                <div className="space-y-3">
                  <div>
                    <label className={`text-sm font-medium transition ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}>From</label>
                    <p className={`transition ${darkMode ? "text-white" : "text-gray-900"}`}>
                      {selected.userName}
                    </p>
                  </div>
                  <div>
                    <label className={`text-sm font-medium transition ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}>Group</label>
                    <p className={`transition ${darkMode ? "text-white" : "text-gray-900"}`}>
                      {selected.groupName}
                    </p>
                  </div>
                  <div>
                    <label className={`text-sm font-medium transition ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}>Time</label>
                    <p className={`transition ${darkMode ? "text-white" : "text-gray-900"}`}>
                      {selected.time}
                    </p>
                  </div>
                  <div>
                    <label className={`text-sm font-medium transition ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}>Message</label>
                    <p className={`mt-2 p-3 rounded border transition ${
                      darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200 text-gray-900"
                    }`}>
                      {selected.text}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className={`text-center transition ${
                darkMode ? "text-gray-400" : "text-gray-600"
              }`}>
                Select a message to view details
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
