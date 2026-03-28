import Header from "@/components/Header";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col items-center justify-center py-20">
          <h1 className="text-4xl font-bold text-yellow-700 mb-4">Welcome to Citrora</h1>
          <p className="text-lg text-gray-700 text-center max-w-2xl">
            Build communities and groups, join members, and stay up-to-date with events.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <a href="/create-community" className="px-4 py-2 rounded-full bg-yellow-500 text-white hover:bg-yellow-600 transition">Create Community</a>
            <a href="/join-community" className="px-4 py-2 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition">Join Community</a>
            <a href="/events" className="px-4 py-2 rounded-full bg-green-500 text-white hover:bg-green-600 transition">Events</a>
          </div>
        </div>
      </main>
    </div>
  );
}
