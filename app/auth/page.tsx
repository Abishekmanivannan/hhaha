"use client";

import { motion } from "framer-motion";
import { useDarkMode } from "@/context/DarkModeContext";
import Link from "next/link";

export default function AuthPage() {
  const { darkMode, setDarkMode } = useDarkMode();

  return (
    <div
      className={`min-h-screen flex items-center justify-center relative overflow-hidden transition duration-500 ${
        darkMode
          ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
          : "bg-gradient-to-br from-blue-50 via-white to-blue-100"
      }`}
    >
      {/* Animated Background Blur Circles */}
      <motion.div
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute w-72 h-72 bg-blue-400 opacity-20 rounded-full blur-3xl top-10 left-10"
      />
      <motion.div
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute w-72 h-72 bg-purple-400 opacity-20 rounded-full blur-3xl bottom-10 right-10"
      />

      {/* Dark Toggle */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.1 }}
        onClick={() => setDarkMode(!darkMode)}
        className={`absolute top-6 right-6 p-3 rounded-full shadow-lg ${
          darkMode
            ? "bg-yellow-400 text-gray-900"
            : "bg-gray-800 text-white"
        }`}
      >
        {darkMode ? "☀️" : "🌙"}
      </motion.button>

      {/* Glass Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className={`backdrop-blur-xl border shadow-2xl rounded-3xl p-10 w-full max-w-md ${
          darkMode
            ? "bg-gray-800/70 border-gray-700"
            : "bg-white/70 border-white"
        }`}
      >
        <h2
          className={`text-3xl font-bold mb-2 ${
            darkMode ? "text-white" : "text-gray-900"
          }`}
        >
          Create Account
        </h2>

        <p
          className={`mb-6 ${
            darkMode ? "text-gray-400" : "text-gray-600"
          }`}
        >
          Join thousands of members today
        </p>

        <div className="flex flex-col gap-3">
          <Link
            href="/auth/signup"
            className="w-full text-center px-4 py-3 rounded-lg bg-blue-600 text-white font-semibold"
          >
            Sign Up
          </Link>
          <Link
            href="/auth/login"
            className="w-full text-center px-4 py-3 rounded-lg border border-blue-600 text-blue-600 font-semibold"
          >
            Sign In
          </Link>
        </div>
      </motion.div>
    </div>
  );
}