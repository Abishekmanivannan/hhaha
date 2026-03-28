"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDarkMode } from "@/context/DarkModeContext";

export default function Sidebar() {
  const pathname = usePathname();
  const { darkMode, setDarkMode } = useDarkMode();

  const menuItems = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Communities", href: "/dashboard/communities" },
    { name: "Messages", href: "/dashboard/messages" },
    { name: "Events", href: "/dashboard/events" },
    { name: "Settings", href: "/dashboard/settings" },
  ];

  return (
    <aside
      className={`fixed left-0 top-0 h-screen w-64 border-r p-6 flex flex-col justify-between
      ${darkMode ? "bg-gray-900 text-white border-gray-700" : "bg-white text-gray-900"}`}
    >
      
      {/* Top Section */}
      <div>
        <h1 className="text-2xl font-bold mb-10">CampusHub</h1>

        <nav className="space-y-3">
          {menuItems.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`block px-4 py-2 rounded-lg transition
                ${
                  active
                    ? "bg-blue-600 text-white"
                    : "hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="space-y-4">

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="w-full px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

        {/* Logout */}
        <button className="w-full px-4 py-2 rounded-lg border hover:bg-gray-100 dark:hover:bg-gray-800">
          Logout
        </button>

      </div>

    </aside>
  );
}