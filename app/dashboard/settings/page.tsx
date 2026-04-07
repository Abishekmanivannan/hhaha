"use client";

import { useState } from "react";
import { useDarkMode } from "@/context/DarkModeContext";

export default function SettingsPage() {
  const { darkMode, setDarkMode } = useDarkMode();

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [profilePublic, setProfilePublic] = useState(false);

  return (
    <div className={`min-h-screen p-6 md:p-10 transition ${darkMode ? "bg-gray-900" : "bg-gradient-to-br from-blue-50 to-white"}`}>

      {/* Page Title */}
      <h1 className={`text-3xl font-bold mb-10 ${darkMode ? "text-white" : "text-gray-800"}`}>Settings</h1>

      <div className="space-y-8 max-w-3xl">

        {/* General Settings */}
        <div className={`shadow-md rounded-2xl p-6 ${darkMode ? "bg-gray-800 border border-gray-700" : "bg-white"}`}>
          <h2 className={`text-xl font-semibold mb-4 ${darkMode ? "text-white" : "text-gray-800"}`}>General Settings</h2>

          <div className={`flex items-center justify-between mb-4 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
            <span>Email Notifications</span>
            <input
              type="checkbox"
              checked={emailNotifications}
              onChange={() => setEmailNotifications(!emailNotifications)}
              className="w-5 h-5"
            />
          </div>

          <div className={`flex items-center justify-between ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
            <span>Public Profile</span>
            <input
              type="checkbox"
              checked={profilePublic}
              onChange={() => setProfilePublic(!profilePublic)}
              className="w-5 h-5"
            />
          </div>
        </div>

        {/* Display Settings */}
        <div className={`shadow-md rounded-2xl p-6 ${darkMode ? "bg-gray-800 border border-gray-700" : "bg-white"}`}>
          <h2 className={`text-xl font-semibold mb-4 ${darkMode ? "text-white" : "text-gray-800"}`}>Display Settings</h2>

          <div className={`flex items-center justify-between ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
            <span>Dark Mode</span>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`px-4 py-2 rounded-lg transition ${darkMode ? "bg-blue-500 text-white hover:bg-blue-600" : "bg-blue-600 text-white hover:bg-blue-700"}`}
            >
              {darkMode ? "Disable" : "Enable"}
            </button>
          </div>
        </div>

        {/* Account Settings */}
        <div className={`shadow-md rounded-2xl p-6 ${darkMode ? "bg-gray-800 border border-gray-700" : "bg-white"}`}>
          <h2 className={`text-xl font-semibold mb-4 ${darkMode ? "text-white" : "text-gray-800"}`}>Account Settings</h2>

          <div className="space-y-3">

            <button className={`w-full text-left px-4 py-3 border rounded-lg transition ${darkMode ? "border-gray-600 bg-gray-700 text-white hover:bg-gray-600" : "border-gray-300 bg-white hover:bg-gray-50"}`}>
              Change Password
            </button>

            <button className={`w-full text-left px-4 py-3 border rounded-lg transition ${darkMode ? "border-gray-600 bg-gray-700 text-white hover:bg-gray-600" : "border-gray-300 bg-white hover:bg-gray-50"}`}>
              Update Email
            </button>

            <button className={`w-full text-left px-4 py-3 border rounded-lg transition ${darkMode ? "border-red-500 bg-red-900/20 text-red-400 hover:bg-red-900/30" : "border-red-300 bg-red-50 text-red-600 hover:bg-red-100"}`}>
              Delete Account
            </button>

          </div>
        </div>

        {/* Privacy Settings */}
        <div className="bg-white shadow-md rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-4">Privacy</h2>

          <div className="space-y-3">

            <button className="w-full text-left px-4 py-3 border rounded-lg hover:bg-gray-50">
              Manage Blocked Users
            </button>

            <button className="w-full text-left px-4 py-3 border rounded-lg hover:bg-gray-50">
              Data & Privacy Options
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}