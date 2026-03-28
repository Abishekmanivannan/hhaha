import Link from "next/link";

interface AuthCardProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  backLink?: {
    href: string;
    text: string;
  };
}

export default function AuthCard({
  title,
  subtitle,
  children,
  backLink,
}: AuthCardProps) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
      {backLink && (
        <Link
          href={backLink.href}
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-6 text-sm group"
        >
          <svg
            className="w-4 h-4 group-hover:-translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          {backLink.text}
        </Link>
      )}
      <h2 className="text-2xl font-bold text-gray-900 mb-2">{title}</h2>
      <p className="text-gray-600 text-sm mb-8">{subtitle}</p>
      {children}
    </div>
  );
}
