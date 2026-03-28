"use client";

import { useDarkMode } from "@/context/DarkModeContext";
import Profile from "@/components/Profile";

export default function ProfilePage() {
  const { darkMode } = useDarkMode();

  return (
    <div className={`min-h-screen transition ${darkMode ? "bg-gray-900" : "bg-gray-50"}`}>
      <Profile />
    </div>
  );
}
