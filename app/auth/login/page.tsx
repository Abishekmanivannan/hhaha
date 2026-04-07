"use client";

import { SignIn } from '@clerk/nextjs';
import { useDarkMode } from '@/context/DarkModeContext';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function LoginPage() {
  const { darkMode, setDarkMode } = useDarkMode();
  const { user, isLoaded } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && user) {
      router.push('/redirect');
    }
  }, [user, isLoaded, router]);

  return (
    <div className={`min-h-screen transition ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`p-3 rounded-full transition shadow-lg ${
            darkMode
              ? 'bg-yellow-400 text-gray-900 hover:bg-yellow-300'
              : 'bg-gray-800 text-white hover:bg-gray-700'
          }`}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>

      <div className="mx-auto max-w-xl p-8">
        <SignIn path="/auth/login" routing="path" signUpUrl="/auth/signup" appearance={{ signIn: { allowGuests: true } }} />
      </div>
    </div>
  );
}
