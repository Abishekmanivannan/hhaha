"use client";

import Header from "@/components/Header";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="p-6 md:p-10">
        <h1 className="text-3xl md:text-4xl font-bold mb-10 text-gray-900">
          Welcome back, Abishek 👋
        </h1>
        <p className="mt-2 mb-12 text-gray-600">
          Here is what is happening in your communities.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 rounded-2xl shadow-md bg-white text-gray-900">
            <h3 className="text-lg font-semibold">3 Communities</h3>
          </div>
          <div className="p-6 rounded-2xl shadow-md bg-white text-gray-900">
            <h3 className="text-lg font-semibold">5 Upcoming Events</h3>
          </div>
          <div className="p-6 rounded-2xl shadow-md bg-white text-gray-900">
            <h3 className="text-lg font-semibold">12 New Messages</h3>
          </div>
        </div>
        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-gray-900">Your Communities</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl shadow-md bg-white text-gray-900">
              <h3 className="text-lg font-bold">CSE 2026 Batch</h3>
              <p className="text-sm mt-2 text-gray-500">120 Members</p>
            </div>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold mb-6 text-gray-900">Suggested Communities</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl shadow-md bg-white text-gray-900">
              <h3 className="text-lg font-bold">Photography Club</h3>
              <p className="text-sm mt-2 text-gray-500">60 Members</p>
              <button className="mt-4 text-sm bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                Join
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
