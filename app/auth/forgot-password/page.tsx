"use client";

import { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const sendCode = async () => {
    setError("");
    if (!email) {
      setError("Please enter your email");
      return;
    }
    setMessage("Verification code sent to " + email);
    setStep(2);
  };

  const resetPassword = async () => {
    setError("");
    if (!code || !password) {
      setError("All fields are required");
      return;
    }
    setMessage("Your password has been reset successfully.");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="absolute top-0 left-0 m-4">
        <div className="w-10 h-10 border-2 border-gray-300" />
      </div>
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Forgot Password</h2>
        {message && <p className="text-green-600 mb-4">{message}</p>}
        {error && <p className="text-red-600 mb-4">{error}</p>}

        {step === 1 && (
          <>
            <p className="text-gray-600 mb-4">
              Enter the email address associated with your account. We&apos;ll send you a
              verification code.
            </p>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-black focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition mb-4"
              placeholder="you@example.com"
            />
            <button
              onClick={sendCode}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition"
            >
              Send Verification Code
            </button>
            <p className="text-sm text-gray-600 mt-4">
              Remembered your password?{' '}
              <Link href="/auth/login" className="text-blue-600 hover:text-blue-700">
                Sign in
              </Link>
            </p>
          </>
        )}

        {step === 2 && (
          <>
            <p className="text-gray-600 mb-4">
              Enter the code sent to your email and choose a new password.
            </p>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-black focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition mb-4"
              placeholder="Verification code"
            />
            <div className="relative mb-4">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-black focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                placeholder="New password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700"
                tabIndex={-1}
              >
                {showPassword ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M4.03 4.97a.75.75 0 10-1.06 1.06l1.378 1.378A9.519 9.519 0 002 10c1.455 2.467 4.11 4.5 8 4.5 1.247 0 2.423-.229 3.507-.64l1.456 1.456a.75.75 0 101.06-1.06l-1.372-1.372A9.49 9.49 0 0018 10c-1.455-2.467-4.11-4.5-8-4.5a9.465 9.465 0 00-2.97.47L4.03 4.97z" />
                    <path d="M9.25 13.75a3.75 3.75 0 004.5-4.5L9.25 13.75z" />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M10 3.25c-3.87 0-7 2.717-7 6.75s3.13 6.75 7 6.75 7-2.717 7-6.75-3.13-6.75-7-6.75z" />
                    <path d="M10 8.75a2.5 2.5 0 100 5 2.5 2.5 0 000-5z" />
                  </svg>
                )}
              </button>
            </div>
            <button
              onClick={resetPassword}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition"
            >
              Reset Password
            </button>
          </>
        )}
      </div>
    </div>
  );
}