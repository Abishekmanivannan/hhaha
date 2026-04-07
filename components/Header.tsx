'use client';

import { useState } from 'react';
import Link from 'next/link';
import { UserButton, useUser } from '@clerk/nextjs';

export default function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const { user, isLoaded } = useUser();

  return (
    <header className="w-full bg-gradient-to-r from-yellow-100 to-white border-b border-yellow-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-400 flex items-center justify-center animate-bounce-slow">
            <svg className="w-6 h-6" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 10c0-2 3-4 5-4s5 2 5 4a5 5 0 0 1-10 0z" />
              <path d="M7.5 11.5a4.5 4.5 0 0 1 9 0c0 1.2-.8 2.2-1.8 2.8a5 5 0 0 1-5.4 0A3.9 3.9 0 0 1 7.5 11.5z" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-blue-700">Citrora</h1>
            <p className="text-xs text-blue-500">Community + Groups + Events</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-md mx-auto">
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4 flex-shrink-0">
          {isLoaded && user ? (
            <UserButton />
          ) : (
            <>
              <Link href="/auth/login" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">Login</Link>
              <Link href="/auth/signup" className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">Sign Up</Link>
            </>
          )}

          {/* Settings Icon */}
          <Link href="/settings" className="w-10 h-10 rounded-full bg-gray-200 text-gray-700 flex items-center justify-center hover:bg-gray-300 transition-colors" title="Settings">
            <span className="text-lg">⚙️</span>
          </Link>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-6 pb-2 flex flex-wrap gap-2 text-sm">
        {['/', '/dashboard', '/profile', '/create-community', '/join-community', '/create-group', '/join-group', '/events'].map((href) => (
          <Link
            key={href}
            href={href}
            className="px-3 py-1 rounded-full bg-white text-gray-600 border border-yellow-200 hover:bg-yellow-100 transition"
          >
            {href === '/' ? 'Home' : href.replace('/', '').replace('-', ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
          </Link>
        ))}
      </nav>
    </header>
  );
}
