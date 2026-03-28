"use client";

import { useState } from "react";

interface InboxProps {
  darkMode?: boolean;
}

type Notification = {
  id: string;
  title: string;
  message: string;
  time: string;
  unread?: boolean;
};

const MOCK: Notification[] = [
  { id: "1", title: "Welcome to the community!", message: "Thanks for joining our local community. Say hi in the general channel.", time: "2h", unread: true },
  { id: "2", title: "Event: Neighborhood Cleanup", message: "A cleanup has been scheduled for Saturday 9am. Volunteers needed!", time: "1d", unread: true },
  { id: "3", title: "New comment on your post", message: "Someone replied to your post about local gardening.", time: "2d" },
  { id: "4", title: "Group invite", message: "You've been invited to 'City Runners' group.", time: "4d" },
  { id: "5", title: "Security alert", message: "We noticed a new sign-in to your account from a new device.", time: "1w" },
];

export default function Inbox({ darkMode = false }: InboxProps) {
  const [notifications, setNotifications] = useState<Notification[]>(MOCK);
  const [selected, setSelected] = useState<Notification | null>(MOCK[0]);

  const markRead = (id: string) => {
    setNotifications((prev) => prev.map(n => n.id === id ? { ...n, unread: false } : n));
  };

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
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">S</div>
              <h3 className="text-lg font-semibold">Notifications</h3>
            </div>
            <nav className="space-y-2 text-sm">
              <button className={`w-full text-left px-3 py-2 rounded flex items-center gap-2 transition ${
                darkMode
                  ? "text-gray-300 hover:bg-gray-700"
                  : "text-gray-900 hover:bg-gray-100"
              }`}>
                <span className="inline-block w-2 h-2 bg-blue-600 rounded-full" />
                All
              </button>
              <button className={`w-full text-left px-3 py-2 rounded flex items-center gap-2 transition ${
                darkMode
                  ? "text-gray-300 hover:bg-gray-700"
                  : "text-gray-900 hover:bg-gray-100"
              }`}>
                <span className="inline-block w-2 h-2 bg-green-500 rounded-full" />
                Mentions
              </button>
              <button className={`w-full text-left px-3 py-2 rounded flex items-center gap-2 transition ${
                darkMode
                  ? "text-gray-300 hover:bg-gray-700"
                  : "text-gray-900 hover:bg-gray-100"
              }`}>
                <span className="inline-block w-2 h-2 bg-yellow-400 rounded-full" />
                Events
              </button>
              <button className={`w-full text-left px-3 py-2 rounded flex items-center gap-2 transition ${
                darkMode
                  ? "text-gray-300 hover:bg-gray-700"
                  : "text-gray-900 hover:bg-gray-100"
              }`}>
                <span className="inline-block w-2 h-2 bg-red-400 rounded-full" />
                Security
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
              }`}>All Notifications</h4>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setNotifications(MOCK)}
                  className={`text-sm hover:underline transition ${
                    darkMode ? "text-blue-400" : "text-blue-600"
                  }`}
                >
                  Refresh
                </button>
                <button
                  onClick={() => setNotifications((prev) => prev.map(n => ({ ...n, unread: false })))}
                  className={`text-sm hover:underline transition ${
                    darkMode ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  Mark all read
                </button>
              </div>
            </div>

            <ul className={`divide-y transition ${
              darkMode ? "divide-gray-700" : "divide-gray-200"
            }`}>
              {notifications.map((n) => (
                <li key={n.id} className={`px-4 py-3 cursor-pointer transition ${
                  n.unread
                    ? darkMode ? "bg-blue-900/20 hover:bg-blue-900/30" : "bg-blue-50 hover:bg-blue-100"
                    : darkMode ? "hover:bg-gray-700" : "hover:bg-gray-50"
                }`} onClick={() => { setSelected(n); markRead(n.id); }}>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className={`font-medium transition ${darkMode ? "text-white" : "text-gray-900"}`}>{n.title}</p>
                      <p className={`text-sm mt-1 transition ${darkMode ? "text-gray-400" : "text-gray-600"}`}>{n.message}</p>
                    </div>
                    <div className={`text-sm transition ${darkMode ? "text-gray-500" : "text-gray-500"}`}>{n.time}</div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Right - details */}
          <aside className={`col-span-1 rounded-lg p-4 transition ${
            darkMode ? "bg-gray-800" : "bg-gray-50"
          }`}>
            <div className="flex items-center justify-between mb-4">
              <h5 className={`text-lg font-semibold transition ${darkMode ? "text-white" : "text-gray-900"}`}>Details</h5>
              <button
                onClick={() => setSelected(null)}
                className={`text-sm hover:underline transition ${darkMode ? "text-gray-400" : "text-gray-500"}`}
              >
                Close
              </button>
            </div>
            {selected ? (
              <div>
                <h6 className={`font-semibold mb-2 transition ${darkMode ? "text-white" : "text-gray-900"}`}>{selected.title}</h6>
                <p className={`text-sm mb-4 transition ${darkMode ? "text-gray-400" : "text-gray-700"}`}>{selected.message}</p>
                <p className={`text-xs transition ${darkMode ? "text-gray-500" : "text-gray-500"}`}>Received: {selected.time} ago</p>
                <div className="mt-6">
                  <button className="px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">Take action</button>
                </div>
              </div>
            ) : (
              <p className={`text-sm transition ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Select a notification to see details.</p>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
