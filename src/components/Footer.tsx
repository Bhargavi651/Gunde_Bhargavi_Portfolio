import { portfolioData } from "../types";

export default function Footer() {
  const { name } = portfolioData.personalInfo;

  return (
    <footer className="border-t border-gray-200/10 bg-white/50 dark:bg-[#0B0B0F]/50 py-12 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
        {/* Designer / Developer Signature */}
        <p className="font-display text-lg font-bold text-gray-900 dark:text-white">
          Designed &amp; Developed by {name}
        </p>

        {/* Professional Title */}
        <p className="text-sm font-semibold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 uppercase">
          Data Analyst | Data Scientist
        </p>

        {/* Technologies Used */}
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Built using React, TypeScript &amp; Tailwind CSS
        </p>

        {/* Copyright */}
        <p className="text-xs font-mono text-gray-400 dark:text-gray-500 pt-4">
          &copy; 2026 {name}
        </p>
      </div>
    </footer>
  );
}
