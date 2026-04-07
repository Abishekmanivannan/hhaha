"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const joinedCommunities = [
  { id: 1, name: "CSE 2026 Batch", members: 120 },
  { id: 2, name: "Hostel Block A", members: 80 },
  { id: 3, name: "AI Club", members: 45 },
];

const suggestedCommunities = [
  { id: 4, name: "Photography Club", members: 60 },
  { id: 5, name: "Coding Ninjas", members: 150 },
];

export default function DashboardPage() {
  return (
    <div className="p-6 md:p-10 relative">

     
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-10"
      >
        <h1 className="text-3xl md:text-4xl font-bold">
          Welcome back, Abishek 👋
        </h1>
        <p className="text-gray-600 mt-2">
          Here&apos;s what&apos;s happening in your communities.
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {["3 Communities", "5 Upcoming Events", "12 New Messages"].map(
          (stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              className="bg-white p-6 rounded-2xl shadow-md"
            >
              <h3 className="text-lg font-semibold">{stat}</h3>
            </motion.div>
          )
        )}
      </div>

      {/* Joined Communities */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">
          Your Communities
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {joinedCommunities.map((community) => (
            <motion.div
              key={community.id}
              whileHover={{ scale: 1.04 }}
              className="bg-white p-6 rounded-2xl shadow-md cursor-pointer"
            >
              <h3 className="text-lg font-bold">
                {community.name}
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                {community.members} Members
              </p>
              <Link
                href={`/community/${community.id}`}
                className="text-blue-600 text-sm mt-4 inline-block"
              >
                Enter →
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Suggested Communities */}
      <div>
        <h2 className="text-2xl font-semibold mb-6">
          Suggested Communities
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {suggestedCommunities.map((community) => (
            <motion.div
              key={community.id}
              whileHover={{ scale: 1.04 }}
              className="bg-white p-6 rounded-2xl shadow-md"
            >
              <h3 className="text-lg font-bold">
                {community.name}
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                {community.members} Members
              </p>
              <button className="mt-4 text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                Join
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Floating Create Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 bg-blue-600 text-white px-6 py-3 rounded-full shadow-lg hover:bg-blue-700 transition"
      >
        + Create Community
      </motion.button>

    </div>
  );
}
