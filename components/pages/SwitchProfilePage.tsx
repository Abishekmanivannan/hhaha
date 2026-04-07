"use client";

import { useState } from "react";
import Header from "@/components/Header";
import { useDarkMode } from "@/context/DarkModeContext";

const mockProfiles = [
  { id: "1", name: "Amber" },
  { id: "2", name: "Citrus Curator" },
  { id: "3", name: "Lemonade Leader" },
];

export default function SwitchProfilePage() {
  const { darkMode } = useDarkMode();
  const [selected, setSelected] = useState<string>(mockProfiles[0].id);
  const [message, setMessage] = useState("");

  const applyProfile = () => {
    const profile = mockProfiles.find((p) => p.id === selected);
    setMessage(`Profile switched to ${profile?.name}`);
  };

  return (
    <div className={`min-h-screen transition ${darkMode ? "bg-gray-900" : "bg-blue-50"}`}>
      <Header />
      <main className="max-w-3xl mx-auto px-6 py-10">
        <h2 className={`text-3xl font-bold mb-4 ${darkMode ? "text-cyan-400" : "text-cyan-700"}`}>Switch Profile</h2>
        <p className={`mb-6 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
          Change between profiles to manage your communities and groups under different personas.
        </p>

        <div className="space-y-3">
          {mockProfiles.map((profile) => (
            <button
              key={profile.id}
              onClick={() => setSelected(profile.id)}
              className={`w-full rounded-lg px-4 py-2 border ${selected === profile.id ? "border-cyan-500 bg-cyan-100" : "border-gray-300 bg-white"}`}
            >
              {profile.name}
            </button>
          ))}
        </div>

        <button onClick={applyProfile} className="mt-6 rounded-lg bg-cyan-600 px-5 py-2.5 text-white hover:bg-cyan-700 transition">
          Apply Profile
        </button>

        {message && <p className="mt-4 rounded-lg bg-green-100 p-3 text-green-800">{message}</p>}
      </main>
    </div>
  );
}
