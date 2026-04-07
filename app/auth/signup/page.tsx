"use client";

import { SignUp } from '@clerk/nextjs';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function SignupPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && user) {
      router.push('/home');
    }
  }, [user, isLoaded, router]);

  return (
    <div className="min-h-screen transition bg-white">
      <div className="mx-auto max-w-xl p-8">
        <SignUp path="/auth/signup" routing="path" signInUrl="/auth/login" />
      </div>
    </div>
  );
}
