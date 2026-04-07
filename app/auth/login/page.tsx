"use client";

import { SignIn } from '@clerk/nextjs';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function LoginPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && user) {
      router.push('/redirect');
    }
  }, [user, isLoaded, router]);

  return (
    <div className="min-h-screen transition bg-white">
      <div className="mx-auto max-w-xl p-8">
        <SignIn path="/auth/login" routing="path" signUpUrl="/auth/signup" appearance={{ signIn: { allowGuests: true } }} />
      </div>
    </div>
  );
}
