import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Auth Error",
  description: "Authentication error page",
};

export default function AuthError({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const error = searchParams.error as string | undefined;

  const getErrorMessage = (errorCode: string | undefined) => {
    switch (errorCode) {
      case "email_exists":
        return {
          title: "Email Already Registered",
          message: "This email is already registered. Try signing in instead.",
          link: { href: "/auth/login", text: "Go to Sign In" },
        };
      case "invalid_credentials":
        return {
          title: "Invalid Credentials",
          message: "The email or password you entered is incorrect.",
          link: { href: "/auth/login", text: "Try Again" },
        };
      case "session_expired":
        return {
          title: "Session Expired",
          message: "Your session has expired. Please sign in again.",
          link: { href: "/auth/login", text: "Sign In Again" },
        };
      default:
        return {
          title: "Something Went Wrong",
          message: "An unexpected error occurred. Please try again.",
          link: { href: "/", text: "Go Home" },
        };
    }
  };

  const errorInfo = getErrorMessage(error);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-8 h-8 text-red-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-2">{errorInfo.title}</h1>
        <p className="text-gray-600 mb-8">{errorInfo.message}</p>

        <div className="space-y-3">
          <Link
            href={errorInfo.link.href}
            className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200"
          >
            {errorInfo.link.text}
          </Link>
          <Link
            href="/"
            className="block w-full border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-3 px-4 rounded-lg transition duration-200"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
