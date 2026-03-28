"use client";

import { useState } from "react";
import Chat from "../../components/chat/Chat";

export default function ChatPage() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`min-h-screen transition ${darkMode ? "bg-gray-900" : "bg-white"}`}>
      {/* Dark Mode Toggle */}
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`p-3 rounded-full transition shadow-lg ${
            darkMode
              ? "bg-yellow-400 text-gray-900 hover:bg-yellow-300"
              : "bg-gray-800 text-white hover:bg-gray-700"
          }`}
          title={darkMode ? "Light Mode" : "Dark Mode"}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>
      <Chat darkMode={darkMode} />
    </div>
  );
}
