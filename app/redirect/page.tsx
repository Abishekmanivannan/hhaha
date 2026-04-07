"use client";

import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function RedirectPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded) {
      if (user) {
        // Check if user has email addresses (not guest)
        if (user.emailAddresses && user.emailAddresses.length > 0) {
          router.push('/home');
        } else {
          // Guest user
          router.push('/dashboard');
        }
      } else {
        // Not signed in, redirect to login
        router.push('/auth/login');
      }
    }
  }, [user, isLoaded, router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
        <p className="mt-4 text-gray-600">Redirecting...</p>
      </div>
    </div>
  );
}