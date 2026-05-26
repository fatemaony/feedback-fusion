import { ReactNode } from "react";

interface GradientHeaderProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
}
export function GradientHeader({
  title,
  subtitle,
  children,
}: GradientHeaderProps) {
  return (
    <div className="relative overflow-hidden rounded-lg sm:rounded-2xl bg-linear-to-r bg-gray-200 p-4 sm:p-8 text-purple-900 mb-6 sm:mb-8">
      <div className="relative z-10">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">{title}</h1>
        {subtitle && (
          <p className="mt-1 sm:mt-2 text-sm sm:text-base lg:text-lg text-gray-600 max-w-2xl">{subtitle}</p>
        )}
        {children}
      </div>
      <div className="absolute right-0 top-0 h-full w-32 sm:w-64 bg-linear-to-l from-white/10 to-transparent"></div>
    </div>
  );
}