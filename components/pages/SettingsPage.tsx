"use client";

import Header from "@/components/Header";
import { useDarkMode } from "@/context/DarkModeContext";

export default function SettingsPage() {
  const { darkMode } = useDarkMode();

  return (
    <div className={`min-h-screen transition ${darkMode ? "bg-gray-900" : "bg-white"}`}>
      <Header />
      <main className="max-w-4xl mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Citrora Settings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <h3 className="text-lg font-semibold mb-2">Account</h3>
            <p className="text-sm text-gray-600">Manage username, email preferences, and security settings.</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <h3 className="text-lg font-semibold mb-2">Notifications</h3>
            <p className="text-sm text-gray-600">Control push and email notifications for communities and events.</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <h3 className="text-lg font-semibold mb-2">Privacy</h3>
            <p className="text-sm text-gray-600">Set profile visibility and membership controls.</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <h3 className="text-lg font-semibold mb-2">Appearance</h3>
            <p className="text-sm text-gray-600">Dark mode and theme settings (handled globally in Citrora).</p>
          </div>
        </div>
      </main>
    </div>
  );
}
