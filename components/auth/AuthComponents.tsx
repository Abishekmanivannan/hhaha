import Link from "next/link";

interface AuthFeatureProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export function AuthFeature({ icon, title, description }: AuthFeatureProps) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex-shrink-0">{icon}</div>
      <div>
        <h3 className="font-semibold text-gray-900">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </div>
  );
}

interface AuthBrandingProps {
  children: React.ReactNode;
}

export function AuthBranding({ children }: AuthBrandingProps) {
  return (
    <div className="hidden md:flex flex-col justify-center space-y-6 text-blue-900">
      {children}
    </div>
  );
}

export default function AuthCheckmark() {
  return (
    <svg
      className="w-6 h-6 text-blue-600"
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
        clipRule="evenodd"
      />
    </svg>
  );
}
