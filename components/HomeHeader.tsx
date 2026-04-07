"use client";

import { useState } from "react";
import Link from "next/link";

export default function HomeHeader() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="w-full border-b transition bg-white border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex-shrink-0 flex items-center gap-3">
          <div className="w-10 h-10 border-2 transition border-gray-300" />
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-md mx-auto">
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 rounded-full border focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition border-gray-300 bg-white text-gray-900 placeholder-gray-500"
          />
        </div>

        {/* Icons */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {/* Inbox Button */}
          <Link
            href="/inbox"
            title="Open inbox"
            aria-label="Open inbox"
            className="w-10 h-10 rounded-full flex items-center justify-center transition bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v6a2 2 0 01-2 2h-4l-2 2-2-2H4a2 2 0 01-2-2V5z" />
            </svg>
          </Link>

          {/* Chat Button */}
          <Link
            href="/chat"
            title="Open chat"
            aria-label="Open chat"
            className="w-10 h-10 rounded-full flex items-center justify-center transition bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H6l-4 4V5z" />
            </svg>
          </Link>

          {/* Switch Profile Button */}
          <button
            className="w-10 h-10 rounded-full flex items-center justify-center transition bg-gray-200 text-gray-700 hover:bg-gray-300"
            title="Switch profile"
          >
            <span className="text-lg">🔄</span>
          </button>

          {/* Settings Button */}
          <button
            className="w-10 h-10 rounded-full flex items-center justify-center transition bg-gray-200 text-gray-700 hover:bg-gray-300"
            title="Settings"
          >
            <span className="text-lg">⚙️</span>
          </button>
        </div>
      </div>
    </header>
  );
}
