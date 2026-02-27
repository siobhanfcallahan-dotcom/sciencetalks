"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-deep text-white text-sm font-bold">
            ST
          </div>
          <span className="text-lg font-semibold text-indigo-deep dark:text-white">
            ScienceTalks
          </span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
          <Link href="/" className="hover:text-teal-bright transition-colors">
            Home
          </Link>
          <Link href="/about" className="hover:text-teal-bright transition-colors">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
